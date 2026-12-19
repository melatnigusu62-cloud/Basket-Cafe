import { orderRouter } from './order-api.js';
import { menuRouter } from './menu-api.js';
import express from 'express';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { pool } from './db.js';

const app = express();
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

app.get('/api/menu', async (_req, res) => {
  try {
    const { rows } = await pool.query(`
      SELECT c.id, c.title, c.label, c.description, c.image, c.image_alt,
             COALESCE(json_agg(json_build_object('id', i.id, 'name', i.name,
               'price', i.price) ORDER BY i.sort_order, i.id)
               FILTER (WHERE i.id IS NOT NULL), '[]') AS items
      FROM categories c
      LEFT JOIN menu_items i ON i.category_id = c.id AND i.available = true
      GROUP BY c.id
      ORDER BY c.sort_order, c.id
    `);
    res.json(rows);
  } catch (error) {
    console.error('Menu database error:', error.message);
    res.status(503).json({ error: 'Menu is temporarily unavailable.' });
  }
});

app.use(express.json());
app.use('/api', orderRouter); 
app.use('/api', menuRouter);
app.use(express.static(path.join(root, 'dist')));
app.get('/', (_req, res) => res.sendFile(path.join(root, 'dist', 'index.html')));
const port = Number(process.env.PORT || 3001);
app.listen(port, () => console.log(`Basket Cafe API listening on http://localhost:${port}`));


