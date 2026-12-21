import pg from 'pg';
import { config } from './config.js';

const { Pool } = pg;

const pool = new Pool({
  host: config.PGHOST,
  port: config.PGPORT,
  database: config.PGDATABASE,
  user: config.PGUSER,
  password: config.PGPASSWORD,
  max: 5,
  idleTimeoutMillis: 30000
});

export async function initSchema() {
  await pool.query(`
    CREATE SCHEMA IF NOT EXISTS tilepress;
    CREATE TABLE IF NOT EXISTS tilepress.notes (
      id TEXT PRIMARY KEY,
      payload TEXT NOT NULL,
      locked BOOLEAN NOT NULL DEFAULT FALSE,
      burn BOOLEAN NOT NULL DEFAULT FALSE,
      delete_token TEXT,
      expires_at TIMESTAMPTZ NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
    ALTER TABLE tilepress.notes ADD COLUMN IF NOT EXISTS delete_token TEXT;
    CREATE INDEX IF NOT EXISTS idx_tilepress_expires ON tilepress.notes (expires_at);
  `);
}

export async function insertNote({ id, payload, locked, burn, deleteToken, expiresAt }) {
  const { rows } = await pool.query(
    `INSERT INTO tilepress.notes (id, payload, locked, burn, delete_token, expires_at)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING id, locked, burn, expires_at`,
    [id, payload, locked, burn, deleteToken, expiresAt]
  );
  return rows[0];
}

export async function findNoteMeta(id) {
  const { rows } = await pool.query(
    `SELECT id, locked, burn, expires_at
     FROM tilepress.notes
     WHERE id = $1 AND expires_at > now()`,
    [id]
  );
  return rows[0] || null;
}

export async function findDeleteToken(id) {
  const { rows } = await pool.query(
    `SELECT id, delete_token FROM tilepress.notes WHERE id = $1 AND expires_at > now()`,
    [id]
  );
  return rows[0] || null;
}

export async function deleteNoteById(id) {
  const res = await pool.query(`DELETE FROM tilepress.notes WHERE id = $1`, [id]);
  return (res.rowCount || 0) > 0;
}

export async function findActiveNote(id) {
  const { rows } = await pool.query(
    `SELECT id, payload, locked, burn, expires_at
     FROM tilepress.notes
     WHERE id = $1 AND expires_at > now()`,
    [id]
  );
  return rows[0] || null;
}

export async function consumeBurnNote(id) {
  const { rows } = await pool.query(
    `DELETE FROM tilepress.notes
     WHERE id = $1 AND burn = TRUE AND expires_at > now()
     RETURNING id, payload, locked, burn, expires_at`,
    [id]
  );
  return rows[0] || null;
}

export async function deleteExpiredNotes() {
  const res = await pool.query(`DELETE FROM tilepress.notes WHERE expires_at <= now()`);
  return res.rowCount || 0;
}

export async function pingDb() {
  await pool.query('SELECT 1');
}
