import { randomBytes, scryptSync } from 'node:crypto';
import pool from '../db.js';

async function createAdmin() {
  const name = process.env.FINCORE_ADMIN_NAME?.trim();
  const email = process.env.FINCORE_ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.FINCORE_ADMIN_PASSWORD;

  if (!name || !email || !password) {
    throw new Error('Admin name, email, and password are required.');
  }

  if (password.length < 12) {
    throw new Error('Admin password must be at least 12 characters.');
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('Please enter a valid email address.');
  }

  const salt = randomBytes(16).toString('hex');
  const hash = scryptSync(password, salt, 64).toString('hex');
  const passwordHash = `${salt}:${hash}`;

  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    const existing = await client.query(
      'SELECT id, email, role FROM customers WHERE email = $1 FOR UPDATE',
      [email],
    );

    if (existing.rowCount && existing.rowCount > 0) {
      throw new Error(
        'This email already exists. No account or password was changed.',
      );
    }

    const result = await client.query(
      `INSERT INTO customers (name, email, password_hash, role)
       VALUES ($1, $2, $3, 'platform_admin')
       RETURNING id, name, email, role`,
      [name, email, passwordHash],
    );

    await client.query('COMMIT');

    console.log('FinCore Admin account created successfully:');
    console.log(result.rows[0]);
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

createAdmin()
  .catch((error: unknown) => {
    console.error('Admin creation failed:', error instanceof Error ? error.message : 'Unknown error');
    process.exitCode = 1;
  })
  .finally(async () => {
    await pool.end();
  });
