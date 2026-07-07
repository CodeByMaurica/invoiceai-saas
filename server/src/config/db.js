const { Pool } = require("pg");
require("dotenv").config();

/**
 * PostgreSQL connection pool.
 * Uses the DATABASE_URL from the .env file.
 */
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

module.exports = pool;