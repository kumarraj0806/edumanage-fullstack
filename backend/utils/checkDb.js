const db = require("../config/db");
(async () => {
    try {
        await db.query("SELECT id, roll_number, name, email, phone, date_of_birth, gender, address, department, year, section, created_at, updated_at FROM students LIMIT 0");
        console.log("Database and all 13 student columns verified.");
    } catch (err) {
        console.error("Database check failed:", err.code || err.message);
        process.exitCode = 1;
    } finally {
        await db.end();
    }
})();
