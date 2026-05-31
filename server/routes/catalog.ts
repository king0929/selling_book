import { Router } from 'express';
import { getSupabase } from '../supabase';
import { toBook, toPackage, type ProductRow } from '../mappers';

export const catalogRouter = Router();

catalogRouter.get('/', async (_req, res, next) => {
  try {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('title', { ascending: true });

    if (error) throw error;

    const rows = (data ?? []) as ProductRow[];
    res.json({
      packages: rows.filter((row) => row.type === 'package').map(toPackage),
      books: rows.filter((row) => row.type === 'book').map(toBook),
    });
  } catch (error) {
    next(error);
  }
});
