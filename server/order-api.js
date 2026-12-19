import { Router } from 'express';
import { pool } from './db.js';

export const orderRouter = Router();
orderRouter.post('/orders', async (req, res) => {
  const { type, tableNumber, name, phone, items } = req.body || {};
  const clean = value => typeof value === 'string' ? value.trim().slice(0, 100) : '';
  if (!['dine-in','takeaway'].includes(type) ||
      (type === 'dine-in' && !clean(tableNumber)) ||
      (type === 'takeaway' && (!clean(name) || !clean(phone))) ||
      !Array.isArray(items) || !items.length || items.length > 100 ||
      items.some(item => !Number.isInteger(item?.id) || !Number.isInteger(item?.quantity) || item.quantity < 1 || item.quantity > 20)) {
    return res.status(400).json({error:'Please check your order details.'});
  }
  const quantities = new Map();
  for (const item of items) quantities.set(item.id, (quantities.get(item.id) || 0) + item.quantity);
  if ([...quantities.values()].some(q => q > 20)) return res.status(400).json({error:'Maximum 20 per item.'});
  let client;
  try {
    client = await pool.connect();
    await client.query('BEGIN');
    const { rows } = await client.query(
      'SELECT id, name, price FROM menu_items WHERE id = ANY($1::int[]) AND available = true AND price IS NOT NULL FOR SHARE',
      [[...quantities.keys()]]
    );
    if (rows.length !== quantities.size) {
      await client.query('ROLLBACK');
      return res.status(400).json({error:'An item is no longer available. Please refresh the menu.'});
    }
    const cents = rows.reduce((sum, item) => sum + Math.round(Number(item.price) * 100) * quantities.get(item.id), 0);
    const { rows: [order] } = await client.query(
      'INSERT INTO cafe_orders (order_type, table_number, customer_name, phone, total) VALUES ($1,$2,$3,$4,$5) RETURNING id, total',
      [type, type === 'dine-in' ? clean(tableNumber) : null, type === 'takeaway' ? clean(name) : null,
       type === 'takeaway' ? clean(phone) : null, (cents / 100).toFixed(2)]
    );
    for (const item of rows) {
      await client.query('INSERT INTO cafe_order_items (order_id, menu_item_id, item_name, unit_price, quantity) VALUES ($1,$2,$3,$4,$5)',
        [order.id, item.id, item.name, item.price, quantities.get(item.id)]);
    }
    await client.query('COMMIT');
    console.log(`New cafe order #${order.id} (${type}), ${order.total} ETB`);
    res.status(201).json(order);
  } catch (error) {
    if (client) await client.query('ROLLBACK').catch(() => {});
    console.error('Order could not be saved:', error.message);
    res.status(503).json({error:'Order could not be saved. Please try again.'});
  } finally {
    client?.release();
  }
});
