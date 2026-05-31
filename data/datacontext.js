const mysql = require('mysql2/promise');
const dotenv = require('dotenv');

// cargamos la configuracion del archivo .env
dotenv.config();

// creamos el pool de conexiones para reutilizar conexiones con la bd
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

module.exports = pool;
