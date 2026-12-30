
import test from "node:test";
import assert from "node:assert/strict";

test("Testing environment is working", () => {
  assert.equal(2 + 2, 4);
});

test("Array operations are working", () => {
  const students = ["Student A", "Student B"];

  assert.equal(students.length, 2);
});

test("Object comparison is working", () => {
  const student = {
    name: "Test Student",
    department: "CSE",
  };

  assert.deepEqual(student, {
    name: "Test Student",
    department: "CSE",
  });
});
