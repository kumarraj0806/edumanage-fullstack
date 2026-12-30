import test from "node:test";
import assert from "node:assert/strict";
import { toApiStudent, fromApiStudent, listStudents, createStudent } from "../src/services/studentApi.js";

const form = {
  fullName: "Demo Student", rollNumber: "DEMO101", email: "demo@example.invalid",
  phone: "9000000000", dateOfBirth: "2004-05-10", gender: "Other", address: "",
  department: "CSE", academicYear: "3", section: "A"
};
const row = { ...toApiStudent(form), id: 17, created_at: "2026-12-30T10:00:00.000Z", updated_at: "2026-12-30T10:00:00.000Z", address: null };
test("maps UI field names and numeric academic year to API", () => {
  assert.equal(toApiStudent(form).name, "Demo Student");
  assert.equal(toApiStudent(form).year, 3);
  assert.equal(toApiStudent(form).date_of_birth, "2004-05-10");
});
test("maps database rows to UI fields without shifting birth dates", () => {
  const result = fromApiStudent(row);
  assert.equal(result.id, "17");
  assert.equal(result.academicYear, "3");
  assert.equal(result.dateOfBirth, "2004-05-10");
  assert.equal(result.address, "");
});
test("encodes search and combined filters in API query", async t => {
  t.mock.method(globalThis, "fetch", async (url) => {
    const q = new URL(url, "http://localhost").searchParams;
    assert.equal(q.get("search"), "A & B");
    assert.equal(q.get("year"), "3");
    assert.equal(q.get("section"), "A");
    return Response.json({ success: true, data: [row] });
  });
  assert.equal((await listStudents({ search: "A & B", academicYear: "3", section: "A" }))[0].id, "17");
});
test("maps field-level backend errors to the React form", async t => {
  t.mock.method(globalThis, "fetch", async () => Response.json({
    success: false, message: "Invalid input", errors: { roll_number: "Invalid", date_of_birth: "Invalid" }
  }, {status: 400}));
  await assert.rejects(createStudent(form), error => error.errors.rollNumber === "Invalid" && error.errors.dateOfBirth === "Invalid");
});
