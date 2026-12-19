import { pool } from './db.js';

try {
  const [command, id] = process.argv.slice(2);
  if (command === '--complete') {
    if (!Number.isInteger(Number(id)) || Number(id) < 1) throw new Error('Provide an order number.');
    const result = await pool.query("UPDATE cafe_orders SET status='completed' WHERE id=$1 AND status='new'", [Number(id)]);
    console.log(result.rowCount ? 'Order completed.' : 'No matching new order.');
  } else {
    const { rows } = await pool.query(`
      SELECT o.id, o.order_type, o.table_number, o.customer_name, o.phone, o.total, o.created_at,
             string_agg(i.quantity || ' x ' || i.item_name, ', ' ORDER BY i.id) AS items
      FROM cafe_orders o JOIN cafe_order_items i ON i.order_id=o.id
      WHERE o.status='new' GROUP BY o.id ORDER BY o.id
    `);
    if (!rows.length) console.log('No new orders.');
    else console.table(rows);
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
