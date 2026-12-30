
import test from "node:test";
import assert from "node:assert/strict";
import { validateStudent } from "../src/utils/validation.js";

// Valid fictional student data
const validStudent = {
  fullName: "Test Student",
  email: "student@example.com",
  phone: "9876543210",
  dateOfBirth: "2005-06-15",
  gender: "Male",
  address: "Hyderabad, Telangana",
  rollNumber: "24011A6601",
  department: "CSE (AI & ML)",
  academicYear: "3",
  section: "A",
};

// Helper function for testing individual fields
function expectFieldError(field, value) {
  const student = {
    ...validStudent,
    [field]: value,
  };

  const errors = validateStudent(student);

  assert.ok(
    errors[field],
    `Expected validation error for ${field}`
  );
}

// ========================================
// VALID STUDENT TESTS
// ========================================

test("Accepts valid student information", () => {
  const errors = validateStudent(validStudent);
  assert.deepEqual(errors, {});
});

test("Accepts an empty optional address", () => {
  const errors = validateStudent({
    ...validStudent,
    address: "",
  });

  assert.deepEqual(errors, {});
});

test("Accepts a name containing spaces", () => {
  const errors = validateStudent({
    ...validStudent,
    fullName: "Test Kumar Student",
  });

  assert.deepEqual(errors, {});
});

// ========================================
// FULL NAME VALIDATION
// ========================================

test("Rejects an empty full name", () => {
  expectFieldError("fullName", "");
});

test("Rejects a whitespace-only name", () => {
  expectFieldError("fullName", "   ");
});

test("Rejects a name shorter than 3 characters", () => {
  expectFieldError("fullName", "AB");
});

test("Rejects a name containing numbers", () => {
  expectFieldError("fullName", "Student123");
});

test("Rejects a name containing invalid symbols", () => {
  expectFieldError("fullName", "Student@Name");
});

test("Rejects a name longer than 100 characters", () => {
  expectFieldError("fullName", "A".repeat(101));
});

// ========================================
// EMAIL VALIDATION
// ========================================

test("Rejects an empty email", () => {
  expectFieldError("email", "");
});

test("Rejects an email without an @ symbol", () => {
  expectFieldError("email", "studentexample.com");
});

test("Rejects an email without a domain extension", () => {
  expectFieldError("email", "student@example");
});

test("Rejects an email containing spaces", () => {
  expectFieldError("email", "student name@example.com");
});

// ========================================
// PHONE NUMBER VALIDATION
// ========================================

test("Rejects an empty phone number", () => {
  expectFieldError("phone", "");
});

test("Rejects a phone number shorter than 10 digits", () => {
  expectFieldError("phone", "987654321");
});

test("Rejects a phone number longer than 10 digits", () => {
  expectFieldError("phone", "98765432101");
});

test("Rejects a phone number containing letters", () => {
  expectFieldError("phone", "98765ABCDE");
});

test("Rejects an invalid Indian mobile number", () => {
  expectFieldError("phone", "1234567890");
});

// ========================================
// DATE OF BIRTH VALIDATION
// ========================================

test("Rejects an empty date of birth", () => {
  expectFieldError("dateOfBirth", "");
});

test("Rejects an invalid date of birth", () => {
  expectFieldError("dateOfBirth", "invalid-date");
});

test("Rejects a future date of birth", () => {
  const futureDate = new Date();

  futureDate.setFullYear(
    futureDate.getFullYear() + 1
  );

  expectFieldError(
    "dateOfBirth",
    futureDate.toISOString().split("T")[0]
  );
});

// ========================================
// GENDER AND ADDRESS VALIDATION
// ========================================

test("Rejects an empty gender", () => {
  expectFieldError("gender", "");
});

test("Rejects an address longer than 300 characters", () => {
  expectFieldError("address", "A".repeat(301));
});

// ========================================
// ROLL NUMBER VALIDATION
// ========================================

test("Rejects an empty roll number", () => {
  expectFieldError("rollNumber", "");
});

test("Rejects a roll number shorter than 3 characters", () => {
  expectFieldError("rollNumber", "AB");
});

test("Rejects a roll number containing special characters", () => {
  expectFieldError("rollNumber", "24011@6601");
});

test("Rejects a roll number longer than 20 characters", () => {
  expectFieldError("rollNumber", "A".repeat(21));
});

// ========================================
// DEPARTMENT VALIDATION
// ========================================

test("Rejects an empty department", () => {
  expectFieldError("department", "");
});

// ========================================
// ACADEMIC YEAR VALIDATION
// ========================================

test("Rejects an empty academic year", () => {
  expectFieldError("academicYear", "");
});

test("Rejects academic year zero", () => {
  expectFieldError("academicYear", "0");
});

test("Rejects academic year greater than four", () => {
  expectFieldError("academicYear", "5");
});

test("Accepts all supported academic years", () => {
  for (const year of ["1", "2", "3", "4"]) {
    const errors = validateStudent({
      ...validStudent,
      academicYear: year,
    });

    assert.deepEqual(errors, {});
  }
});

// ========================================
// SECTION VALIDATION
// ========================================

test("Rejects an empty section", () => {
  expectFieldError("section", "");
});

test("Rejects an unsupported section", () => {
  expectFieldError("section", "Z");
});

test("Accepts all supported sections", () => {
  for (const section of ["A", "B", "C", "D"]) {
    const errors = validateStudent({
      ...validStudent,
      section,
    });

    assert.deepEqual(errors, {});
  }
});

// ========================================
// COMPLETE FORM VALIDATION
// ========================================

test("Rejects a completely empty registration form", () => {
  const emptyStudent = {
    fullName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    address: "",
    rollNumber: "",
    department: "",
    academicYear: "",
    section: "",
  };

  const errors = validateStudent(emptyStudent);

  assert.equal(Object.keys(errors).length, 9);
  assert.equal(errors.address, undefined);
});

test("Detects multiple invalid fields simultaneously", () => {
  const errors = validateStudent({
    ...validStudent,
    fullName: "",
    email: "invalid-email",
    phone: "123",
    rollNumber: "",
  });

  assert.ok(errors.fullName);
  assert.ok(errors.email);
  assert.ok(errors.phone);
  assert.ok(errors.rollNumber);

  assert.equal(Object.keys(errors).length, 4);
});


// ========================================
// ADDITIONAL EDGE CASE TESTS
// ========================================

test("Rejects February 30 as an invalid calendar date", () => {
  expectFieldError("dateOfBirth", "2005-02-30");
});

test("Rejects February 29 in a non-leap year", () => {
  expectFieldError("dateOfBirth", "2005-02-29");
});

test("Accepts February 29 in a valid leap year", () => {
  const errors = validateStudent({
    ...validStudent,
    dateOfBirth: "2004-02-29",
  });

  assert.deepEqual(errors, {});
});

test("Rejects April 31 as an invalid calendar date", () => {
  expectFieldError("dateOfBirth", "2005-04-31");
});

test("Rejects an invalid calendar month", () => {
  expectFieldError("dateOfBirth", "2005-13-15");
});

test("Rejects an invalid calendar day", () => {
  expectFieldError("dateOfBirth", "2005-01-32");
});

test("Rejects an unsupported date format", () => {
  expectFieldError("dateOfBirth", "15/06/2005");
});

test("Rejects unsupported gender values", () => {
  expectFieldError("gender", "Invalid Gender");
});

test("Rejects unsupported department values", () => {
  expectFieldError("department", "Unknown Department");
});

test("Rejects a numeric phone number value", () => {
  expectFieldError("phone", 9876543210);
});

test("Rejects a numeric roll number value", () => {
  expectFieldError("rollNumber", 123456);
});

test("Rejects a missing full name safely", () => {
  expectFieldError("fullName", undefined);
});

test("Rejects a null email safely", () => {
  expectFieldError("email", null);
});

test("Rejects a non-string address", () => {
  expectFieldError("address", 12345);
});

test("Handles an empty object without crashing", () => {
  const errors = validateStudent({});

  assert.equal(Object.keys(errors).length, 9);
});

test("Handles null form data without crashing", () => {
  const errors = validateStudent(null);

  assert.equal(Object.keys(errors).length, 9);
});

test("Handles undefined form data without crashing", () => {
  const errors = validateStudent(undefined);

  assert.equal(Object.keys(errors).length, 9);
});

test("Rejects a name containing only punctuation", () => {
  expectFieldError("fullName", "---");
});

test("Accepts names containing apostrophes", () => {
  const errors = validateStudent({
    ...validStudent,
    fullName: "John O'Connor",
  });

  assert.deepEqual(errors, {});
});

test("Accepts names containing Unicode letters", () => {
  const errors = validateStudent({
    ...validStudent,
    fullName: "కుమార్ రాజ్",
  });

  assert.deepEqual(errors, {});
});
