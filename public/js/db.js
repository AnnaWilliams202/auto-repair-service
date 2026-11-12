// db.js
// A connection pool shared by the whole app.
//
// Why a pool, not a single client?
// Opening a fresh Postgres connection per request means a TCP
// handshake + authentication every time â€” slow. A pool keeps a
// set of ready connections and lends one out per query.

const { Pool } = require('pg');
const path = require('path');
require('dotenv').config({ path: '.env' });

const pool = new Pool({
  host:     process.env.DB_HOST     || 'localhost',
  port:     Number(process.env.DB_PORT) || 5432,
  user:     process.env.DB_USER     || 'postgres',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME     || 'shop_db'
});

module.exports = pool;
