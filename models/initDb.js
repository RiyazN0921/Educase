const pool = require('../config/db.config.js')

async function initDB() {
  const createTableQuery = `
    CREATE TABLE IF NOT EXISTS schools (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      address TEXT,
      latitude DECIMAL(10, 8) NOT NULL,
      longitude DECIMAL(11, 8) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

  const connection = await pool.getConnection();
  try {
    await connection.query(createTableQuery);
    console.log("Schools table is ready.");
  } catch (err) {
    console.error("Error creating table:", err);
  } finally {
    connection.release();
  }
}

initDB();
