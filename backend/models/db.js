// backend/models/db.js
const mysql = require('mysql2/promise');
require('dotenv').config();

// Validate environment variables
if (!process.env.DB_HOST || !process.env.DB_USER || !process.env.DB_NAME) {
  console.error('❌ Error: Missing required database environment variables');
  console.error('Required: DB_HOST, DB_USER, DB_PASSWORD, DB_NAME');
  process.exit(1);
}

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

pool.getConnection()
  .then(connection => {
    console.log(`✅ Connected to MySQL database: ${connection.config.database}`);
    connection.release();
  })
  .catch(err => {
    console.error('❌ Error connecting to MySQL:', err.message);
    console.error('Make sure:');
    console.error('  1. MySQL server is running');
    console.error('  2. Database "' + process.env.DB_NAME + '" exists');
    console.error('  3. Credentials in .env are correct');
    process.exit(1);
  });

module.exports = pool;