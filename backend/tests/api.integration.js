const test = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const app = require("../server");
const db = require("../config/db");

test("SQL-backed REST API: health, create, read, search, validation, update, delete", async t => {
    // Unique test fixture, cleaned up even if a check fails.
    const roll = "T" + crypto.randomBytes(6).toString("hex").toUpperCase();
    const record = {
        roll_number: roll, name: "Integration Test", email: roll.toLowerCase() + "@example.invalid",
        phone: "9000000000", date_of_birth: "2004-02-29", gender: "Other",
        address: "Synthetic test record", department: "CSE (AI & ML)", year: 3, section: "A"
    };
    const server = app.listen(0, "127.0.0.1");
    await new Promise((resolve, reject) => { server.once("listening", resolve); server.once("error", reject); });
    const base = "http://127.0.0.1:" + server.address().port + "/api";
    const auth = process.env.DEMO_USERNAME && process.env.DEMO_PASSWORD
        ? { Authorization: "Basic " + Buffer.from(process.env.DEMO_USERNAME + ":" + process.env.DEMO_PASSWORD).toString("base64") } : {};
    async function call(path, method = "GET", body) {
        const response = await fetch(base + path, {
            method,
            headers: { ...auth, ...(body === undefined ? {} : {"Content-Type": "application/json"}) },
            ...(body === undefined ? {} : {body: JSON.stringify(body)})
        });
        return { status: response.status, data: await response.json() };
    }
    let id;
    t.after(async () => {
        try { await db.execute("DELETE FROM students WHERE roll_number = ?", [roll]); }
        finally { await new Promise(resolve => server.close(resolve)); await db.end(); }
    });
    await t.test("health confirms SQL connection", async () => {
        const response = await call("/health");
        assert.equal(response.status, 200);
        assert.equal(response.data.database, "Connected");
    });
    await t.test("invalid student rejected", async () => assert.equal((await call("/students","POST",{})).status,400));
    await t.test("register persists every field", async () => {
        const r = await call("/students", "POST", record);
        assert.equal(r.status, 201);
        id = r.data.studentId;
        assert.ok(id);
        for (const key of Object.keys(record)) assert.equal(r.data.data[key], record[key]);
    });
    await t.test("duplicate roll/email rejected", async () => assert.equal((await call("/students","POST",record)).status,409));
    await t.test("retrieve single record and verify stored SQL row", async () => {
        const r = await call("/students/" + id);
        assert.equal(r.status,200);
        assert.equal(r.data.data.roll_number,roll);
        const [rows] = await db.execute("SELECT date_of_birth, email FROM students WHERE id = ?",[id]);
        assert.equal(rows[0].date_of_birth,"2004-02-29");
        assert.equal(rows[0].email, record.email);
    });
    await t.test("server search and combined filters", async () => {
        const q = new URLSearchParams({ search: roll, department: record.department, year:"3", section:"A" });
        const r = await call("/students?" + q);
        assert.equal(r.status,200);
        assert.equal(r.data.count,1);
        assert.equal(r.data.data[0].id,id);
        q.set("year","2");
        assert.equal((await call("/students?"+q)).data.count,0);
        assert.equal((await call("/students?year=5")).status,400);
    });
    await t.test("edit and retrieve updated values", async () => {
        const updated = { ...record, name: "Updated Student", year: 4, address: "Updated address" };
        const r = await call("/students/" + id,"PUT",updated);
        assert.equal(r.status,200);
        assert.equal(r.data.data.year,4);
        assert.equal((await call("/students/"+id)).data.data.name, "Updated Student");
        assert.equal((await call("/students/"+id,"PUT",updated)).status,200);
    });
    await t.test("delete, not found, invalid id", async () => {
        assert.equal((await call("/students/"+id,"DELETE")).status,200);
        assert.equal((await call("/students/"+id)).status,404);
        assert.equal((await call("/students/"+id,"DELETE")).status,404);
        assert.equal((await call("/students/nope")).status,400);
    });
});
