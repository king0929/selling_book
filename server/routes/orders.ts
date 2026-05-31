import { Router } from 'express';
import { getSupabase } from '../supabase';
import { toOrderRecord, type OrderItemRow, type OrderRow, type ProductRow } from '../mappers';

export const ordersRouter = Router();

type CreateOrderBody = {
  customerInfo?: {
    name?: string;
    phone?: string;
    school?: string;
    location?: string;
    remarks?: string;
  };
  items?: Array<{
    type?: 'package' | 'book';
    id?: string;
    quantity?: number;
  }>;
};

ordersRouter.get('/', async (_req, res, next) => {
  try {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('orders')
      .select('*, order_items(*)')
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json(((data ?? []) as OrderRow[]).map(toOrderRecord));
  } catch (error) {
    next(error);
  }
});

ordersRouter.post('/', async (req, res, next) => {
  try {
    const supabase = getSupabase();
    const body = req.body as CreateOrderBody;
    const customerInfo = body.customerInfo;
    const items = body.items ?? [];

    if (!customerInfo?.name?.trim()) {
      return res.status(400).json({ error: 'Name is required.' });
    }
    if (!customerInfo.phone?.trim() || !/^1[3-9]\d{9}$/.test(customerInfo.phone)) {
      return res.status(400).json({ error: 'A valid 11-digit Chinese mobile number is required.' });
    }
    if (!items.length) {
      return res.status(400).json({ error: 'Cart is empty.' });
    }

    const normalizedItems = items.map((item) => ({
      type: item.type,
      id: item.id,
      quantity: Number(item.quantity),
    }));

    if (normalizedItems.some((item) => !item.id || !item.type || !Number.isInteger(item.quantity) || item.quantity < 1)) {
      return res.status(400).json({ error: 'Every item needs a type, product id, and positive quantity.' });
    }

    const productIds = [...new Set(normalizedItems.map((item) => item.id))];
    const { data: productsData, error: productsError } = await supabase
      .from('products')
      .select('*')
      .in('id', productIds);

    if (productsError) throw productsError;

    const productById = new Map(((productsData ?? []) as ProductRow[]).map((product) => [product.id, product]));
    const missingItem = normalizedItems.find((item) => !productById.has(item.id));
    if (missingItem) {
      return res.status(400).json({ error: `Product not found: ${missingItem.id}` });
    }
    const mismatchedItem = normalizedItems.find((item) => productById.get(item.id)?.type !== item.type);
    if (mismatchedItem) {
      return res.status(400).json({ error: `Product type mismatch: ${mismatchedItem.id}` });
    }

    const enrichedItems: OrderItemRow[] = normalizedItems.map((item) => {
      const product = productById.get(item.id)!;
      return {
        type: product.type,
        product_id: product.id,
        quantity: item.quantity,
        unit_price: Number(product.price),
        title_snapshot: product.title,
        subtitle_snapshot:
          product.type === 'package'
            ? `${product.category} · ${product.books_count ?? 0}本书`
            : `${product.author ?? ''} · ${product.category}`,
        cover_image_snapshot: product.cover_image,
      };
    });

    const packagesCount = enrichedItems
      .filter((item) => item.type === 'package')
      .reduce((total, item) => total + item.quantity, 0);
    const booksCount = enrichedItems
      .filter((item) => item.type === 'book')
      .reduce((total, item) => total + item.quantity, 0);
    const actualCount = enrichedItems.reduce((total, item) => {
      const product = productById.get(item.product_id)!;
      return total + item.quantity * (product.type === 'book' ? 1 : product.books_count ?? 0);
    }, 0);
    const totalPrice = enrichedItems.reduce((total, item) => total + item.quantity * item.unit_price, 0);
    const now = new Date();
    const orderId = `ORD-${now.getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const { data: orderData, error: orderError } = await supabase
      .from('orders')
      .insert({
        id: orderId,
        packages_count: packagesCount,
        books_count: booksCount,
        actual_count: actualCount,
        total_price: totalPrice,
        status: '已提交',
        customer_name: customerInfo.name.trim(),
        customer_phone: customerInfo.phone.trim(),
        customer_school: customerInfo.school?.trim() ?? '',
        customer_location: customerInfo.location?.trim() ?? '',
        customer_remarks: customerInfo.remarks?.trim() ?? '',
      })
      .select('*')
      .single();

    if (orderError) throw orderError;

    const { data: orderItemsData, error: orderItemsError } = await supabase
      .from('order_items')
      .insert(
        enrichedItems.map((item) => ({
          order_id: orderId,
          type: item.type,
          product_id: item.product_id,
          quantity: item.quantity,
          unit_price: item.unit_price,
          subtotal: item.quantity * item.unit_price,
          title_snapshot: item.title_snapshot,
          subtitle_snapshot: item.subtitle_snapshot,
          cover_image_snapshot: item.cover_image_snapshot,
        })),
      )
      .select('*');

    if (orderItemsError) throw orderItemsError;

    res.status(201).json(toOrderRecord({
      ...(orderData as OrderRow),
      order_items: orderItemsData as OrderItemRow[],
    }));
  } catch (error) {
    next(error);
  }
});
