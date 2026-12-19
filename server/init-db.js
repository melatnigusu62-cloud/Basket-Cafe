import { readFile } from 'node:fs/promises';
import { pool } from './db.js';

try {
  for (const file of ['schema.sql', 'seed.sql', 'menu-upgrade.sql', 'orders.sql']) {
    await pool.query(await readFile(new URL(file, import.meta.url), 'utf8'));
  }
  console.log('Basket Cafe database initialized.');
} catch (error) {
  console.error('Database initialization failed:', error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}


