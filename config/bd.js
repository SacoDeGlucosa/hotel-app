const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '1159terminator',
  database: 'hotel',
  port: 3307
});

db.connect(err => {
  if (err) {
    console.error("Error conexión:", err);
  } else {
    console.log("🔥 Conectado a MySQL");
  }
});

module.exports = db;