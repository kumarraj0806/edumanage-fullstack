
import test, { beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";

import {
  loadStudents,
  saveStudents,
} from "../src/utils/storage.js";

// ========================================
// STORAGE CONFIGURATION
// ========================================

const STORAGE_KEY = "edumanage_students_v1";

// ========================================
// MOCK LOCAL STORAGE
// ========================================

class MockLocalStorage {
  constructor() {
    this.data = new Map();
  }

  getItem(key) {
    return this.data.has(key)
      ? this.data.get(key)
      : null;
  }

  setItem(key, value) {
    this.data.set(key, String(value));
  }

  removeItem(key) {
    this.data.delete(key);
  }

  clear() {
    this.data.clear();
  }
}

let mockStorage;
let originalStorageDescriptor;

beforeEach(() => {
  originalStorageDescriptor =
    Object.getOwnPropertyDescriptor(
      globalThis,
      "localStorage"
    );

  mockStorage = new MockLocalStorage();

  Object.defineProperty(globalThis, "localStorage", {
    value: mockStorage,
    writable: true,
    configurable: true,
  });
});

afterEach(() => {
  if (originalStorageDescriptor) {
    Object.defineProperty(
      globalThis,
      "localStorage",
      originalStorageDescriptor
    );
  } else {
    delete globalThis.localStorage;
  }
});

// ========================================
// FICTIONAL STUDENT RECORDS
// ========================================

const studentOne = {
  id: "student-001",
  fullName: "Test Student One",
  email: "student1@example.com",
  phone: "9876543210",
  dateOfBirth: "2005-06-15",
  gender: "Male",
  address: "Hyderabad",
  rollNumber: "TEST001",
  department: "CSE (AI & ML)",
  academicYear: "3",
  section: "A",
  createdAt: "2026-12-20T10:00:00.000Z",
};

const studentTwo = {
  id: "student-002",
  fullName: "Test Student Two",
  email: "student2@example.com",
  phone: "9876543211",
  dateOfBirth: "2006-04-12",
  gender: "Female",
  address: "",
  rollNumber: "TEST002",
  department: "CSE",
  academicYear: "2",
  section: "B",
  createdAt: "2026-12-21T10:00:00.000Z",
};

const students = [studentOne, studentTwo];

// ========================================
// LOADING TESTS
// ========================================

test("Loads an empty array when storage is empty", () => {
  const result = loadStudents();

  assert.equal(result.success, true);
  assert.deepEqual(result.students, []);
});

test("Loads a saved empty student array", () => {
  mockStorage.setItem(STORAGE_KEY, "[]");

  const result = loadStudents();

  assert.equal(result.success, true);
  assert.deepEqual(result.students, []);
});

test("Loads a single saved student", () => {
  mockStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([studentOne])
  );

  const result = loadStudents();

  assert.equal(result.success, true);
  assert.deepEqual(result.students, [studentOne]);
});

test("Loads multiple saved students", () => {
  mockStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(students)
  );

  const result = loadStudents();

  assert.equal(result.success, true);
  assert.deepEqual(result.students, students);
});

test("Preserves student IDs while loading", () => {
  mockStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(students)
  );

  const result = loadStudents();

  assert.deepEqual(
    result.students.map((student) => student.id),
    ["student-001", "student-002"]
  );
});

test("Preserves student registration timestamps", () => {
  mockStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([studentOne])
  );

  const result = loadStudents();

  assert.equal(
    result.students[0].createdAt,
    studentOne.createdAt
  );
});

// ========================================
// SAVING TESTS
// ========================================

test("Saves an empty student array", () => {
  const result = saveStudents([]);

  assert.equal(result.success, true);
  assert.equal(
    mockStorage.getItem(STORAGE_KEY),
    "[]"
  );
});

test("Saves a single student", () => {
  const result = saveStudents([studentOne]);

  assert.equal(result.success, true);

  assert.deepEqual(
    JSON.parse(mockStorage.getItem(STORAGE_KEY)),
    [studentOne]
  );
});

test("Saves multiple students", () => {
  const result = saveStudents(students);

  assert.equal(result.success, true);

  assert.deepEqual(
    JSON.parse(mockStorage.getItem(STORAGE_KEY)),
    students
  );
});

test("Overwrites previous records with updated records", () => {
  saveStudents([studentOne]);

  const result = saveStudents(students);

  assert.equal(result.success, true);
  assert.deepEqual(
    loadStudents().students,
    students
  );
});

test("Saving does not modify original student objects", () => {
  const original = structuredClone(students);

  saveStudents(students);

  assert.deepEqual(students, original);
});

// ========================================
// PERSISTENCE TESTS
// ========================================

test("Successfully saves and reloads student records", () => {
  const saved = saveStudents(students);
  const loaded = loadStudents();

  assert.equal(saved.success, true);
  assert.equal(loaded.success, true);
  assert.deepEqual(loaded.students, students);
});

test("Persists a newly added student", () => {
  saveStudents([studentOne]);

  const existing = loadStudents().students;

  saveStudents([...existing, studentTwo]);

  assert.equal(loadStudents().students.length, 2);
});

test("Persists edited student information", () => {
  saveStudents(students);

  const updatedStudents = students.map((student) =>
    student.id === studentOne.id
      ? {
          ...student,
          fullName: "Updated Student Name",
          updatedAt: "2026-12-28T10:00:00.000Z",
        }
      : student
  );

  const result = saveStudents(updatedStudents);

  assert.equal(result.success, true);

  const loaded = loadStudents().students;

  assert.equal(
    loaded[0].fullName,
    "Updated Student Name"
  );

  assert.equal(
    loaded[0].updatedAt,
    "2026-12-28T10:00:00.000Z"
  );
});

test("Preserves ID and createdAt after saving edits", () => {
  const updatedStudent = {
    ...studentOne,
    fullName: "Updated Student",
  };

  saveStudents([updatedStudent]);

  const loaded = loadStudents().students[0];

  assert.equal(loaded.id, studentOne.id);
  assert.equal(
    loaded.createdAt,
    studentOne.createdAt
  );
});

test("Persists student deletion", () => {
  saveStudents(students);

  const remainingStudents = students.filter(
    (student) => student.id !== studentOne.id
  );

  saveStudents(remainingStudents);

  assert.deepEqual(
    loadStudents().students,
    [studentTwo]
  );
});

test("Persists deletion of all student records", () => {
  saveStudents(students);
  saveStudents([]);

  const result = loadStudents();

  assert.equal(result.success, true);
  assert.deepEqual(result.students, []);
});

// ========================================
// CORRUPTED STORAGE TESTS
// ========================================

test("Handles corrupted JSON safely", () => {
  mockStorage.setItem(
    STORAGE_KEY,
    "invalid-json-test"
  );

  const result = loadStudents();

  assert.equal(result.success, false);
  assert.deepEqual(result.students, []);
  assert.ok(result.message);
});

test("Rejects a stored object instead of an array", () => {
  mockStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(studentOne)
  );

  const result = loadStudents();

  assert.equal(result.success, false);
  assert.deepEqual(result.students, []);
});

test("Rejects stored null data", () => {
  mockStorage.setItem(STORAGE_KEY, "null");

  assert.equal(loadStudents().success, false);
});

test("Rejects stored numeric data", () => {
  mockStorage.setItem(STORAGE_KEY, "123");

  assert.equal(loadStudents().success, false);
});

test("Rejects stored string data", () => {
  mockStorage.setItem(
    STORAGE_KEY,
    JSON.stringify("invalid students")
  );

  assert.equal(loadStudents().success, false);
});

test("Rejects an array containing null records", () => {
  mockStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([null])
  );

  assert.equal(loadStudents().success, false);
});

test("Rejects an array containing invalid records", () => {
  mockStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([{ name: "Incomplete Student" }])
  );

  assert.equal(loadStudents().success, false);
});

test("Rejects a student with an invalid field type", () => {
  mockStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([
      {
        ...studentOne,
        academicYear: 3,
      },
    ])
  );

  assert.equal(loadStudents().success, false);
});

test("Rejects a mixture of valid and invalid records", () => {
  mockStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([studentOne, null])
  );

  const result = loadStudents();

  assert.equal(result.success, false);
  assert.deepEqual(result.students, []);
});

test("Does not overwrite corrupted data while loading", () => {
  const corruptedData = "invalid-json-test";

  mockStorage.setItem(STORAGE_KEY, corruptedData);

  loadStudents();

  assert.equal(
    mockStorage.getItem(STORAGE_KEY),
    corruptedData
  );
});

// ========================================
// INVALID SAVE TESTS
// ========================================

test("Rejects saving null data", () => {
  const result = saveStudents(null);

  assert.equal(result.success, false);
});

test("Rejects saving an object instead of an array", () => {
  const result = saveStudents(studentOne);

  assert.equal(result.success, false);
});

test("Rejects saving incomplete student records", () => {
  const result = saveStudents([
    { fullName: "Incomplete Student" },
  ]);

  assert.equal(result.success, false);
});

test("Rejects saving an array containing null", () => {
  const result = saveStudents([null]);

  assert.equal(result.success, false);
});

test("Preserves existing records after an invalid save", () => {
  saveStudents(students);

  const originalData = mockStorage.getItem(
    STORAGE_KEY
  );

  const result = saveStudents([null]);

  assert.equal(result.success, false);

  assert.equal(
    mockStorage.getItem(STORAGE_KEY),
    originalData
  );
});

// ========================================
// STORAGE FAILURE TESTS
// ========================================

test("Handles storage read permission errors", () => {
  mockStorage.getItem = () => {
    throw new Error("Storage access denied");
  };

  const result = loadStudents();

  assert.equal(result.success, false);
  assert.deepEqual(result.students, []);
  assert.ok(result.message);
});

test("Handles storage write permission errors", () => {
  mockStorage.setItem = () => {
    throw new Error("Storage write denied");
  };

  const result = saveStudents(students);

  assert.equal(result.success, false);
  assert.ok(result.message);
});

test("Handles storage quota exceeded errors", () => {
  mockStorage.setItem = () => {
    throw new DOMException(
      "Storage quota exceeded",
      "QuotaExceededError"
    );
  };

  const result = saveStudents(students);

  assert.equal(result.success, false);
  assert.ok(result.message);
});

test("Preserves existing records when a write fails", () => {
  saveStudents([studentOne]);

  const originalData = mockStorage.getItem(
    STORAGE_KEY
  );

  mockStorage.setItem = () => {
    throw new Error("Storage write failed");
  };

  const result = saveStudents(students);

  assert.equal(result.success, false);

  assert.equal(
    mockStorage.getItem(STORAGE_KEY),
    originalData
  );
});

test("Does not modify unrelated storage entries", () => {
  mockStorage.setItem("other_application", "test-value");

  saveStudents(students);
  loadStudents();

  assert.equal(
    mockStorage.getItem("other_application"),
    "test-value"
  );
});

// ========================================
// ADDITIONAL DATA INTEGRITY TESTS
// ========================================

test("Rejects duplicate student IDs", () => {
  const result = saveStudents([
    studentOne,
    {
      ...studentTwo,
      id: studentOne.id,
    },
  ]);

  assert.equal(result.success, false);
});

test("Rejects duplicate roll numbers", () => {
  const result = saveStudents([
    studentOne,
    {
      ...studentTwo,
      rollNumber: studentOne.rollNumber,
    },
  ]);

  assert.equal(result.success, false);
});

test("Detects case-insensitive duplicate roll numbers", () => {
  const result = saveStudents([
    studentOne,
    {
      ...studentTwo,
      rollNumber: studentOne.rollNumber.toLowerCase(),
    },
  ]);

  assert.equal(result.success, false);
});

test("Rejects duplicate email addresses", () => {
  const result = saveStudents([
    studentOne,
    {
      ...studentTwo,
      email: studentOne.email,
    },
  ]);

  assert.equal(result.success, false);
});

test("Detects case-insensitive duplicate emails", () => {
  const result = saveStudents([
    studentOne,
    {
      ...studentTwo,
      email: studentOne.email.toUpperCase(),
    },
  ]);

  assert.equal(result.success, false);
});

test("Detects duplicate emails with extra whitespace", () => {
  const result = saveStudents([
    studentOne,
    {
      ...studentTwo,
      email: ` ${studentOne.email} `,
    },
  ]);

  assert.equal(result.success, false);
});

test("Rejects an empty student ID", () => {
  const result = saveStudents([
    {
      ...studentOne,
      id: "",
    },
  ]);

  assert.equal(result.success, false);
});

test("Rejects a whitespace-only student name", () => {
  const result = saveStudents([
    {
      ...studentOne,
      fullName: "   ",
    },
  ]);

  assert.equal(result.success, false);
});

test("Rejects an invalid registration timestamp", () => {
  const result = saveStudents([
    {
      ...studentOne,
      createdAt: "invalid-date",
    },
  ]);

  assert.equal(result.success, false);
});

test("Rejects an invalid update timestamp", () => {
  const result = saveStudents([
    {
      ...studentOne,
      updatedAt: "invalid-date",
    },
  ]);

  assert.equal(result.success, false);
});

test("Accepts records without an update timestamp", () => {
  const result = saveStudents([studentOne]);

  assert.equal(result.success, true);
});

test("Rejects an unsupported stored academic year", () => {
  const result = saveStudents([
    {
      ...studentOne,
      academicYear: "5",
    },
  ]);

  assert.equal(result.success, false);
});

test("Rejects an unsupported stored section", () => {
  const result = saveStudents([
    {
      ...studentOne,
      section: "Z",
    },
  ]);

  assert.equal(result.success, false);
});

test("Rejects duplicate records while loading", () => {
  mockStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([studentOne, studentOne])
  );

  const result = loadStudents();

  assert.equal(result.success, false);
  assert.deepEqual(result.students, []);
});

test("Preserves existing data after duplicate save failure", () => {
  saveStudents(students);

  const originalData = mockStorage.getItem(
    STORAGE_KEY
  );

  const result = saveStudents([
    studentOne,
    studentOne,
  ]);

  assert.equal(result.success, false);

  assert.equal(
    mockStorage.getItem(STORAGE_KEY),
    originalData
  );
});
