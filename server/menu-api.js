import { Router } from 'express';
import { pool } from './db.js';

export const menuRouter = Router();
menuRouter.get('/items', async (_req, res) => {
  try {
    const { rows } = await pool.query(`
      SELECT i.id, i.category_id, c.label, i.name, i.price,
             i.description, i.ingredients, i.spice_level, i.color, i.image
      FROM menu_items i JOIN categories c ON c.id = i.category_id
      WHERE i.available = true
      ORDER BY c.sort_order, c.id, i.sort_order, i.id
    `);
    res.json(rows);
  } catch (error) {
    console.error('Menu database error:', error.message);
    res.status(503).json({ error: 'Menu is temporarily unavailable.' });
  }
});
