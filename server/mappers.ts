import type { Book, BookPackage, CartItem, OrderRecord } from '../src/types';

export type ProductRow = {
  id: string;
  type: 'package' | 'book';
  title: string;
  author: string | null;
  category: string;
  price: number;
  original_price: number | null;
  cover_image: string;
  description: string;
  detail: string | null;
  books_count: number | null;
  books_list: string[] | null;
  long_description: string | null;
  target_audience: string | null;
  detailed_books: BookPackage['detailedBooks'] | null;
  tags: string[] | null;
  specs: string | null;
};

export type OrderItemRow = {
  type: 'package' | 'book';
  product_id: string;
  quantity: number;
  unit_price: number;
  title_snapshot: string;
  subtitle_snapshot: string;
  cover_image_snapshot: string | null;
};

export type OrderRow = {
  id: string;
  created_at: string;
  packages_count: number;
  books_count: number;
  actual_count: number;
  total_price: number;
  status: OrderRecord['status'];
  customer_name: string;
  customer_phone: string;
  customer_school: string | null;
  customer_location: string | null;
  customer_remarks: string | null;
  order_items?: OrderItemRow[];
};

export function toBook(row: ProductRow): Book {
  return {
    id: row.id,
    title: row.title,
    author: row.author ?? '',
    category: row.category,
    price: Number(row.price),
    originalPrice: row.original_price ?? undefined,
    coverImage: row.cover_image,
    description: row.description,
    detail: row.detail ?? undefined,
    tags: row.tags ?? undefined,
    specs: row.specs ?? undefined,
  };
}

export function toPackage(row: ProductRow): BookPackage {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    price: Number(row.price),
    description: row.description,
    booksCount: row.books_count ?? 0,
    booksList: row.books_list ?? [],
    coverImage: row.cover_image,
    longDescription: row.long_description ?? undefined,
    targetAudience: row.target_audience ?? undefined,
    detailedBooks: row.detailed_books ?? undefined,
  };
}

export function toCartItem(row: OrderItemRow): CartItem {
  return {
    type: row.type,
    id: row.product_id,
    quantity: row.quantity,
    price: Number(row.unit_price),
    title: row.title_snapshot,
    subtitle: row.subtitle_snapshot,
    coverImage: row.cover_image_snapshot ?? undefined,
  };
}

export function toOrderRecord(row: OrderRow): OrderRecord {
  const createdAt = new Date(row.created_at);
  const date = `${createdAt.getFullYear()}年${String(createdAt.getMonth() + 1).padStart(2, '0')}月${String(createdAt.getDate()).padStart(2, '0')}日`;
  const time = `${String(createdAt.getHours()).padStart(2, '0')}:${String(createdAt.getMinutes()).padStart(2, '0')}`;

  return {
    id: row.id,
    date,
    time,
    packagesCount: row.packages_count,
    booksCount: row.books_count,
    actualCount: row.actual_count,
    totalPrice: Number(row.total_price),
    status: row.status,
    customerInfo: {
      name: row.customer_name,
      phone: row.customer_phone,
      school: row.customer_school ?? '',
      location: row.customer_location ?? '',
      remarks: row.customer_remarks ?? '',
    },
    items: (row.order_items ?? []).map(toCartItem),
  };
}
