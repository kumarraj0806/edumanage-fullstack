
import test from "node:test";
import assert from "node:assert/strict";

import {
  getDashboardStats,
  getDepartmentDistribution,
  getAcademicYearDistribution,
  getRecentRegistrations,
} from "../src/utils/dashboardStats.js";

// ========================================
// TEST DATA
// ========================================

const DAY = 24 * 60 * 60 * 1000;
const now = Date.now();

function daysAgo(days) {
  return new Date(now - days * DAY).toISOString();
}

const students = [
  {
    id: "1",
    fullName: "Arjun Kumar",
    department: "CSE (AI & ML)",
    academicYear: "3",
    createdAt: daysAgo(1),
  },
  {
    id: "2",
    fullName: "Priya Sharma",
    department: "CSE",
    academicYear: "2",
    createdAt: daysAgo(3),
  },
  {
    id: "3",
    fullName: "Rahul Kumar",
    department: "CSE (AI & ML)",
    academicYear: "3",
    createdAt: daysAgo(5),
  },
  {
    id: "4",
    fullName: "Sneha Reddy",
    department: "ECE",
    academicYear: "1",
    createdAt: daysAgo(10),
  },
  {
    id: "5",
    fullName: "Vikram Rao",
    department: "CSE",
    academicYear: "4",
    createdAt: daysAgo(15),
  },
  {
    id: "6",
    fullName: "Ananya Rao",
    department: "CSE (AI & ML)",
    academicYear: "3",
    createdAt: daysAgo(20),
  },
];

// ========================================
// DASHBOARD KPI TESTS
// ========================================

test("Returns zero statistics for an empty dataset", () => {
  const stats = getDashboardStats([]);

  assert.equal(stats.totalStudents, 0);
  assert.equal(stats.newRegistrations, 0);
  assert.equal(stats.totalDepartments, 0);
  assert.equal(stats.totalAcademicYears, 0);
});

test("Calculates total student count correctly", () => {
  const stats = getDashboardStats(students);

  assert.equal(stats.totalStudents, 6);
});

test("Calculates unique department count", () => {
  const stats = getDashboardStats(students);

  assert.equal(stats.totalDepartments, 3);
});

test("Calculates unique academic year count", () => {
  const stats = getDashboardStats(students);

  assert.equal(stats.totalAcademicYears, 4);
});

test("Counts registrations within the last seven days", () => {
  const stats = getDashboardStats(students);

  assert.equal(stats.newRegistrations, 3);
});

test("Excludes registrations older than seven days", () => {
  const stats = getDashboardStats([
    {
      ...students[0],
      createdAt: daysAgo(8),
    },
  ]);

  assert.equal(stats.newRegistrations, 0);
});

test("Excludes future registration dates", () => {
  const stats = getDashboardStats([
    {
      ...students[0],
      createdAt: daysAgo(-2),
    },
  ]);

  assert.equal(stats.newRegistrations, 0);
});

test("Excludes invalid registration dates", () => {
  const stats = getDashboardStats([
    {
      ...students[0],
      createdAt: "invalid-date",
    },
  ]);

  assert.equal(stats.newRegistrations, 0);
});

test("Calculates statistics for a single student", () => {
  const stats = getDashboardStats([students[0]]);

  assert.equal(stats.totalStudents, 1);
  assert.equal(stats.totalDepartments, 1);
  assert.equal(stats.totalAcademicYears, 1);
  assert.equal(stats.newRegistrations, 1);
});

test("Does not count duplicate departments multiple times", () => {
  const stats = getDashboardStats([
    students[0],
    students[2],
    students[5],
  ]);

  assert.equal(stats.totalStudents, 3);
  assert.equal(stats.totalDepartments, 1);
});

test("Does not count duplicate academic years multiple times", () => {
  const stats = getDashboardStats([
    students[0],
    students[2],
    students[5],
  ]);

  assert.equal(stats.totalAcademicYears, 1);
});

test("Updates total count when a student is removed", () => {
  const updatedStudents = students.filter(
    (student) => student.id !== "1"
  );

  const stats = getDashboardStats(updatedStudents);

  assert.equal(stats.totalStudents, 5);
  assert.equal(stats.newRegistrations, 2);
});

// ========================================
// DEPARTMENT DISTRIBUTION TESTS
// ========================================

test("Returns empty department distribution for no students", () => {
  assert.deepEqual(
    getDepartmentDistribution([]),
    []
  );
});

test("Returns the correct number of departments", () => {
  const distribution = getDepartmentDistribution(students);

  assert.equal(distribution.length, 3);
});

test("Calculates AI and ML department student count", () => {
  const distribution = getDepartmentDistribution(students);

  const department = distribution.find(
    (item) => item.department === "CSE (AI & ML)"
  );

  assert.equal(department.count, 3);
});

test("Calculates CSE department student count", () => {
  const distribution = getDepartmentDistribution(students);

  const department = distribution.find(
    (item) => item.department === "CSE"
  );

  assert.equal(department.count, 2);
});

test("Calculates ECE department student count", () => {
  const distribution = getDepartmentDistribution(students);

  const department = distribution.find(
    (item) => item.department === "ECE"
  );

  assert.equal(department.count, 1);
});

test("Calculates department percentages correctly", () => {
  const distribution = getDepartmentDistribution(students);

  const percentages = distribution.map(
    (item) => item.percentage
  );

  assert.deepEqual(percentages, [50, 33, 17]);
});

test("Sorts departments by student count in descending order", () => {
  const distribution = getDepartmentDistribution(students);

  assert.deepEqual(
    distribution.map((item) => item.count),
    [3, 2, 1]
  );
});

test("Sorts equally populated departments alphabetically", () => {
  const distribution = getDepartmentDistribution([
    students[3],
    students[1],
  ]);

  assert.deepEqual(
    distribution.map((item) => item.department),
    ["CSE", "ECE"]
  );
});

test("Returns 100 percent for a single department", () => {
  const distribution = getDepartmentDistribution([
    students[0],
    students[2],
    students[5],
  ]);

  assert.equal(distribution.length, 1);
  assert.equal(distribution[0].percentage, 100);
});

test("Department counts equal the total number of students", () => {
  const distribution = getDepartmentDistribution(students);

  const total = distribution.reduce(
    (sum, item) => sum + item.count,
    0
  );

  assert.equal(total, students.length);
});

// ========================================
// ACADEMIC YEAR DISTRIBUTION TESTS
// ========================================

test("Returns four academic years for an empty dataset", () => {
  const distribution = getAcademicYearDistribution([]);

  assert.equal(distribution.length, 4);
});

test("Returns zero counts when no students exist", () => {
  const distribution = getAcademicYearDistribution([]);

  assert.deepEqual(
    distribution.map((item) => item.count),
    [0, 0, 0, 0]
  );
});

test("Calculates first-year student count", () => {
  const distribution = getAcademicYearDistribution(students);

  assert.equal(distribution[0].count, 1);
});

test("Calculates second-year student count", () => {
  const distribution = getAcademicYearDistribution(students);

  assert.equal(distribution[1].count, 1);
});

test("Calculates third-year student count", () => {
  const distribution = getAcademicYearDistribution(students);

  assert.equal(distribution[2].count, 3);
});

test("Calculates fourth-year student count", () => {
  const distribution = getAcademicYearDistribution(students);

  assert.equal(distribution[3].count, 1);
});

test("Returns correct academic year labels", () => {
  const distribution = getAcademicYearDistribution(students);

  assert.deepEqual(
    distribution.map((item) => item.label),
    ["1st Year", "2nd Year", "3rd Year", "4th Year"]
  );
});

test("Academic year counts equal total student count", () => {
  const distribution = getAcademicYearDistribution(students);

  const total = distribution.reduce(
    (sum, item) => sum + item.count,
    0
  );

  assert.equal(total, students.length);
});

test("Includes zero counts for unrepresented academic years", () => {
  const distribution = getAcademicYearDistribution([
    students[0],
    students[2],
    students[5],
  ]);

  assert.deepEqual(
    distribution.map((item) => item.count),
    [0, 0, 3, 0]
  );
});

// ========================================
// RECENT REGISTRATION TESTS
// ========================================

test("Returns no recent registrations for an empty dataset", () => {
  assert.deepEqual(
    getRecentRegistrations([]),
    []
  );
});

test("Returns a maximum of five registrations by default", () => {
  const recent = getRecentRegistrations(students);

  assert.equal(recent.length, 5);
});

test("Returns the newest student first", () => {
  const recent = getRecentRegistrations(students);

  assert.equal(recent[0].id, "1");
});

test("Sorts registrations from newest to oldest", () => {
  const shuffledStudents = [
    students[4],
    students[2],
    students[0],
    students[5],
    students[1],
    students[3],
  ];

  const recent = getRecentRegistrations(shuffledStudents);

  assert.deepEqual(
    recent.map((student) => student.id),
    ["1", "2", "3", "4", "5"]
  );
});

test("Supports a custom registration limit", () => {
  const recent = getRecentRegistrations(students, 3);

  assert.equal(recent.length, 3);
});

test("Returns available students when fewer than five exist", () => {
  const recent = getRecentRegistrations([
    students[0],
    students[1],
  ]);

  assert.equal(recent.length, 2);
});

test("Returns an empty array when the limit is zero", () => {
  assert.deepEqual(
    getRecentRegistrations(students, 0),
    []
  );
});

test("Excludes the oldest registration when the limit is reached", () => {
  const recent = getRecentRegistrations(students);

  assert.equal(
    recent.some((student) => student.id === "6"),
    false
  );
});

test("Recent registration sorting preserves the original dataset", () => {
  const shuffledStudents = [...students].reverse();
  const originalStudents = structuredClone(shuffledStudents);

  getRecentRegistrations(shuffledStudents);

  assert.deepEqual(
    shuffledStudents,
    originalStudents
  );
});

// ========================================
// DATA INTEGRITY TEST
// ========================================

test("Dashboard calculations do not modify student records", () => {
  const originalStudents = structuredClone(students);

  getDashboardStats(students);
  getDepartmentDistribution(students);
  getAcademicYearDistribution(students);
  getRecentRegistrations(students);

  assert.deepEqual(students, originalStudents);
});

