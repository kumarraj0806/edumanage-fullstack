// CI-only: executes the checked-in schema on the ephemeral MySQL service.
const mysql = require("mysql2/promise");
const fs = require("node:fs");
const path = require("node:path");
(async () => {
    if (!process.env.CI_DB_ROOT_PASSWORD) throw new Error("CI_DB_ROOT_PASSWORD is required");
    const db = await mysql.createConnection({
        host: "127.0.0.1", port: 3306, user: "root",
        password: process.env.CI_DB_ROOT_PASSWORD, multipleStatements: true
    });
    try {
        await db.query(fs.readFileSync(path.resolve(__dirname, "../database/schema.sql"), "utf8"));
    } finally { await db.end(); }
})().catch(error => { console.error(error.message); process.exitCode = 1; });
