import fs from 'node:fs';
import { BOOK_PACKAGES, SINGLE_BOOKS } from '../src/types';

function sqlString(value: string | undefined | null) {
  if (value === undefined || value === null) return 'null';
  return `'${value.replaceAll("'", "''")}'`;
}

function sqlNumber(value: number | undefined | null) {
  return value === undefined || value === null ? 'null' : String(value);
}

function sqlJson(value: unknown) {
  if (value === undefined || value === null) return 'null';
  return `'${JSON.stringify(value).replaceAll("'", "''")}'::jsonb`;
}

const rows: string[] = [];

BOOK_PACKAGES.forEach((pkg, index) => {
  rows.push(`(
  ${sqlString(pkg.id)},
  'package',
  ${sqlString(pkg.title)},
  null,
  ${sqlString(pkg.category)},
  ${sqlNumber(pkg.price)},
  null,
  ${sqlString(pkg.coverImage)},
  ${sqlString(pkg.description)},
  null,
  ${sqlNumber(pkg.booksCount)},
  ${sqlJson(pkg.booksList)},
  ${sqlString(pkg.longDescription)},
  ${sqlString(pkg.targetAudience)},
  ${sqlJson(pkg.detailedBooks)},
  null,
  null,
  ${index}
)`);
});

SINGLE_BOOKS.forEach((book, index) => {
  rows.push(`(
  ${sqlString(book.id)},
  'book',
  ${sqlString(book.title)},
  ${sqlString(book.author)},
  ${sqlString(book.category)},
  ${sqlNumber(book.price)},
  ${sqlNumber(book.originalPrice)},
  ${sqlString(book.coverImage)},
  ${sqlString(book.description)},
  ${sqlString(book.detail)},
  null,
  null,
  null,
  null,
  null,
  ${sqlJson(book.tags)},
  ${sqlString(book.specs)},
  ${BOOK_PACKAGES.length + index}
)`);
});

const sql = `insert into public.products (
  id,
  type,
  title,
  author,
  category,
  price,
  original_price,
  cover_image,
  description,
  detail,
  books_count,
  books_list,
  long_description,
  target_audience,
  detailed_books,
  tags,
  specs,
  sort_order
) values
${rows.join(',\n')}
on conflict (id) do update set
  type = excluded.type,
  title = excluded.title,
  author = excluded.author,
  category = excluded.category,
  price = excluded.price,
  original_price = excluded.original_price,
  cover_image = excluded.cover_image,
  description = excluded.description,
  detail = excluded.detail,
  books_count = excluded.books_count,
  books_list = excluded.books_list,
  long_description = excluded.long_description,
  target_audience = excluded.target_audience,
  detailed_books = excluded.detailed_books,
  tags = excluded.tags,
  specs = excluded.specs,
  sort_order = excluded.sort_order,
  updated_at = now();
`;

fs.writeFileSync('supabase/seed.sql', sql, 'utf8');
