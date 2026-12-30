const mysql = require("mysql2/promise");
const path = require("node:path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env"), quiet: true });

// Railway's private network is already encrypted, so fetching MySQL's RSA key over it is safe there.
const onPrivateNetwork = (process.env.DB_HOST || "").endsWith(".railway.internal");

const pool = mysql.createPool({
    allowPublicKeyRetrieval: onPrivateNetwork,
    host: process.env.DB_HOST || "127.0.0.1",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "student_app",
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || "student_management_fullstack",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 100,
    connectTimeout: 10000,
    dateStrings: ["DATE"],
    timezone: "Z",
    ...(process.env.DB_SSL === "true" ? { ssl: { rejectUnauthorized: true, ...(process.env.DB_SSL_CA ? { ca: process.env.DB_SSL_CA.replace(/\\n/g, "\n") } : {}) } } : {})
});

// TIMESTAMP values are returned consistently regardless of the SQL server's local timezone.
pool.on("connection", connection => {
    connection.query("SET time_zone = '+00:00'", error => {
        if (error) connection.destroy();
    });
});

module.exports = pool;
