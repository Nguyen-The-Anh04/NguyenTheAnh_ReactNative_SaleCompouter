const mysql = require('mysql2');
require('dotenv').config();

const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

connection.connect(error => {
  if (error) {
    console.error("❌ Kết nối MySQL thất bại:", error.message);
    process.exit(1);
  }
  console.log("✅ Đã kết nối MySQL database");
});
  
module.exports = connection;
