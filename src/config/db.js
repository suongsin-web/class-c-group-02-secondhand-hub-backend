const mysql = require('mysql2/promise');

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
};

const pool = mysql.createPool(dbConfig);

pool.on('error', (err) => {
  console.error('Unexpected MySQL pool error:', err.message);
});

async function verifyDbConnection() {
  try {
    const connection = await pool.getConnection();
    await connection.ping();
    connection.release();
    console.log(
      `Connected to MySQL database "${dbConfig.database}" at ${dbConfig.host}:${dbConfig.port}`
    );
  } catch (err) {
    console.error('MySQL connection error:', err.message);
    if (!dbConfig.user || !dbConfig.database) {
      console.error('Verify DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, and DB_NAME in .env.');
    }
    throw err;
  }
}

module.exports = {
  pool,
  verifyDbConnection,
};