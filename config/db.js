const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "subscription_db",
  password: "Pratham1234/*",
  port: 5432,
});

module.exports = pool;