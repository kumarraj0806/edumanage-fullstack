
import test from "node:test";
import assert from "node:assert/strict";

import {
  initialFilters,
  filterStudents,
  hasActiveFilters,
  getUniqueDepartments,
} from "../src/utils/studentFilters.js";

// Fictional student records for testing
const students = [
  {
    id: "1",
    fullName: "Arjun Kumar",
    rollNumber: "24011A6601",
    email: "arjun@example.com",
    department: "CSE (AI & ML)",
    academicYear: "3",
    section: "A",
  },
  {
    id: "2",
    fullName: "Priya Sharma",
    rollNumber: "24011A0502",
    email: "priya@example.com",
    department: "CSE",
    academicYear: "2",
    section: "B",
  },
  {
    id: "3",
    fullName: "Rahul Kumar",
    rollNumber: "24011A6603",
    email: "rahul@example.com",
    department: "CSE (AI & ML)",
    academicYear: "3",
    section: "B",
  },
  {
    id: "4",
    fullName: "Sneha Reddy",
    rollNumber: "24011A0404",
    email: "sneha@example.com",
    department: "ECE",
    academicYear: "1",
    section: "A",
  },
  {
    id: "5",
    fullName: "Vikram Rao",
    rollNumber: "24011A0505",
    email: "vikram@example.com",
    department: "CSE",
    academicYear: "4",
    section: "C",
  },
];

// Helper function
function applyFilters(filters = {}) {
  return filterStudents(students, {
    ...initialFilters,
    ...filters,
  });
}

// ========================================
// BASIC FILTERING TESTS
// ========================================

test("Returns all students when no filters are applied", () => {
  assert.deepEqual(applyFilters(), students);
});

test("Returns an empty array for an empty dataset", () => {
  assert.deepEqual(
    filterStudents([], initialFilters),
    []
  );
});

test("Returns no students when search has no matches", () => {
  assert.deepEqual(
    applyFilters({ search: "Unknown Student" }),
    []
  );
});

// ========================================
// NAME SEARCH TESTS
// ========================================

test("Searches students by full name", () => {
  const result = applyFilters({
    search: "Arjun Kumar",
  });

  assert.equal(result.length, 1);
  assert.equal(result[0].id, "1");
});

test("Searches students by partial name", () => {
  const result = applyFilters({
    search: "Kumar",
  });

  assert.equal(result.length, 2);
});

test("Name search is case insensitive", () => {
  const result = applyFilters({
    search: "ARJUN",
  });

  assert.equal(result.length, 1);
  assert.equal(result[0].id, "1");
});

test("Ignores leading and trailing search spaces", () => {
  const result = applyFilters({
    search: "  Priya  ",
  });

  assert.equal(result.length, 1);
  assert.equal(result[0].id, "2");
});

test("Whitespace-only search returns all students", () => {
  assert.deepEqual(
    applyFilters({ search: "   " }),
    students
  );
});

// ========================================
// ROLL NUMBER SEARCH TESTS
// ========================================

test("Searches by complete roll number", () => {
  const result = applyFilters({
    search: "24011A6603",
  });

  assert.equal(result.length, 1);
  assert.equal(result[0].id, "3");
});

test("Searches by partial roll number", () => {
  const result = applyFilters({
    search: "A66",
  });

  assert.equal(result.length, 2);
});

test("Roll number search is case insensitive", () => {
  const result = applyFilters({
    search: "24011a6601",
  });

  assert.equal(result.length, 1);
  assert.equal(result[0].id, "1");
});

// ========================================
// EMAIL SEARCH TESTS
// ========================================

test("Searches by complete email address", () => {
  const result = applyFilters({
    search: "sneha@example.com",
  });

  assert.equal(result.length, 1);
  assert.equal(result[0].id, "4");
});

test("Searches by partial email address", () => {
  const result = applyFilters({
    search: "rahul@",
  });

  assert.equal(result.length, 1);
  assert.equal(result[0].id, "3");
});

test("Email search is case insensitive", () => {
  const result = applyFilters({
    search: "VIKRAM@EXAMPLE.COM",
  });

  assert.equal(result.length, 1);
  assert.equal(result[0].id, "5");
});

// ========================================
// DEPARTMENT FILTER TESTS
// ========================================

test("Filters students by CSE department", () => {
  const result = applyFilters({
    department: "CSE",
  });

  assert.equal(result.length, 2);
  assert.ok(
    result.every(
      (student) => student.department === "CSE"
    )
  );
});

test("Filters students by AI and ML department", () => {
  const result = applyFilters({
    department: "CSE (AI & ML)",
  });

  assert.equal(result.length, 2);
});

test("Returns no records for an unknown department", () => {
  assert.deepEqual(
    applyFilters({ department: "Mechanical Engineering" }),
    []
  );
});

// ========================================
// ACADEMIC YEAR FILTER TESTS
// ========================================

test("Filters first-year students", () => {
  const result = applyFilters({
    academicYear: "1",
  });

  assert.equal(result.length, 1);
  assert.equal(result[0].id, "4");
});

test("Filters second-year students", () => {
  const result = applyFilters({
    academicYear: "2",
  });

  assert.equal(result.length, 1);
  assert.equal(result[0].id, "2");
});

test("Filters third-year students", () => {
  const result = applyFilters({
    academicYear: "3",
  });

  assert.equal(result.length, 2);
});

test("Filters fourth-year students", () => {
  const result = applyFilters({
    academicYear: "4",
  });

  assert.equal(result.length, 1);
  assert.equal(result[0].id, "5");
});

// ========================================
// SECTION FILTER TESTS
// ========================================

test("Filters section A students", () => {
  const result = applyFilters({
    section: "A",
  });

  assert.equal(result.length, 2);
});

test("Filters section B students", () => {
  const result = applyFilters({
    section: "B",
  });

  assert.equal(result.length, 2);
});

test("Filters section C students", () => {
  const result = applyFilters({
    section: "C",
  });

  assert.equal(result.length, 1);
  assert.equal(result[0].id, "5");
});

test("Returns no students for an empty section", () => {
  assert.deepEqual(
    applyFilters({ section: "D" }),
    []
  );
});

// ========================================
// COMBINED FILTER TESTS
// ========================================

test("Combines department and academic year filters", () => {
  const result = applyFilters({
    department: "CSE (AI & ML)",
    academicYear: "3",
  });

  assert.equal(result.length, 2);
});

test("Combines department and section filters", () => {
  const result = applyFilters({
    department: "CSE",
    section: "B",
  });

  assert.equal(result.length, 1);
  assert.equal(result[0].id, "2");
});

test("Combines search and department filters", () => {
  const result = applyFilters({
    search: "Kumar",
    department: "CSE (AI & ML)",
  });

  assert.equal(result.length, 2);
});

test("Combines all four filters", () => {
  const result = applyFilters({
    search: "Rahul",
    department: "CSE (AI & ML)",
    academicYear: "3",
    section: "B",
  });

  assert.equal(result.length, 1);
  assert.equal(result[0].id, "3");
});

test("Returns no matches for conflicting filters", () => {
  const result = applyFilters({
    department: "ECE",
    academicYear: "4",
    section: "C",
  });

  assert.deepEqual(result, []);
});

test("Filtering does not modify the original dataset", () => {
  const originalStudents = structuredClone(students);

  applyFilters({
    department: "CSE",
    section: "B",
  });

  assert.deepEqual(students, originalStudents);
});

// ========================================
// ACTIVE FILTER DETECTION TESTS
// ========================================

test("Detects no active filters by default", () => {
  assert.equal(
    hasActiveFilters(initialFilters),
    false
  );
});

test("Detects an active search filter", () => {
  assert.equal(
    hasActiveFilters({
      ...initialFilters,
      search: "Arjun",
    }),
    true
  );
});

test("Detects an active department filter", () => {
  assert.equal(
    hasActiveFilters({
      ...initialFilters,
      department: "CSE",
    }),
    true
  );
});

test("Detects an active academic year filter", () => {
  assert.equal(
    hasActiveFilters({
      ...initialFilters,
      academicYear: "3",
    }),
    true
  );
});

test("Detects an active section filter", () => {
  assert.equal(
    hasActiveFilters({
      ...initialFilters,
      section: "A",
    }),
    true
  );
});

test("Ignores whitespace-only active filters", () => {
  assert.equal(
    hasActiveFilters({
      ...initialFilters,
      search: "   ",
    }),
    false
  );
});

// ========================================
// UNIQUE DEPARTMENT TESTS
// ========================================

test("Extracts unique departments without duplicates", () => {
  const departments = getUniqueDepartments(students);

  assert.equal(departments.length, 3);
});

test("Returns departments in alphabetical order", () => {
  assert.deepEqual(
    getUniqueDepartments(students),
    ["CSE", "CSE (AI & ML)", "ECE"]
  );
});

test("Returns an empty department list for no students", () => {
  assert.deepEqual(
    getUniqueDepartments([]),
    []
  );
});

test("Returns one department when all students share it", () => {
  const sameDepartmentStudents = [
    { department: "CSE" },
    { department: "CSE" },
    { department: "CSE" },
  ];

  assert.deepEqual(
    getUniqueDepartments(sameDepartmentStudents),
    ["CSE"]
  );
});
