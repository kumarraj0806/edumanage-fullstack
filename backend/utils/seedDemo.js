// Optional synthetic records for a demonstration. Never overwrites existing students.
const db = require("../config/db");
const examples = [
    ["DEMO101", "Aarav Demo", "aarav.demo@example.invalid", "9000000001", "2005-06-12", "Male", "CSE (AI & ML)", 3, "A"],
    ["DEMO102", "Ananya Demo", "ananya.demo@example.invalid", "9000000002", "2006-01-18", "Female", "CSE", 2, "B"],
    ["DEMO103", "Ishaan Demo", "ishaan.demo@example.invalid", "9000000003", "2004-11-23", "Male", "ECE", 4, "A"],
    ["DEMO104", "Meera Demo", "meera.demo@example.invalid", "9000000004", "2006-09-10", "Female", "Information Technology", 1, "A"],
    ["DEMO105", "Vihaan Demo", "vihaan.demo@example.invalid", "9000000005", "2005-02-14", "Male", "CSE (AI & ML)", 3, "B"],
    ["DEMO106", "Diya Demo", "diya.demo@example.invalid", "9000000006", "2005-08-27", "Female", "CSE (Data Science)", 2, "A"]
];
(async () => {
    let inserted = 0;
    try {
        for (const row of examples) {
            const [result] = await db.execute(
                "INSERT IGNORE INTO students (roll_number,name,email,phone,date_of_birth,gender,department,year,section) VALUES (?,?,?,?,?,?,?,?,?)",
                row
            );
            inserted += result.affectedRows;
        }
        console.log(`Added ${inserted} demonstration records (existing rows were not changed).`);
    } catch (error) {
        console.error("Demo seeding failed:", error.message);
        process.exitCode = 1;
    } finally { await db.end(); }
})();
