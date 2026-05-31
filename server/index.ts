import express from 'express';
import 'dotenv/config';
import { catalogRouter } from './routes/catalog';
import { ordersRouter } from './routes/orders';

const app = express();
const port = Number(process.env.API_PORT ?? 3001);

app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.use('/api/catalog', catalogRouter);
app.use('/api/orders', ordersRouter);

app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  const message = err instanceof Error ? err.message : 'Unexpected server error.';
  console.error(err);
  res.status(500).json({ error: message });
});

app.listen(port, () => {
  console.log(`API server listening on http://localhost:${port}`);
});
