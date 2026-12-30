
export function getDashboardStats(students) {
  const totalStudents = students.length;

  const departments = new Set(
    students.map((student) => student.department)
  );

  const academicYears = new Set(
    students.map((student) => student.academicYear)
  );

  const now = Date.now();

  const sevenDaysAgo =
    now - 7 * 24 * 60 * 60 * 1000;

  const newRegistrations = students.filter((student) => {
    const registrationDate = new Date(
      student.createdAt
    ).getTime();

    return (
      registrationDate >= sevenDaysAgo &&
      registrationDate <= now
    );
  }).length;

  return {
    totalStudents,
    newRegistrations,
    totalDepartments: departments.size,
    totalAcademicYears: academicYears.size,
  };
}

export function getDepartmentDistribution(students) {
  const departmentCounts = {};

  students.forEach((student) => {
    const department = student.department;

    departmentCounts[department] =
      (departmentCounts[department] || 0) + 1;
  });

  return Object.entries(departmentCounts)
    .map(([department, count]) => ({
      department,
      count,
      percentage:
        students.length > 0
          ? Math.round((count / students.length) * 100)
          : 0,
    }))
    .sort(
      (a, b) =>
        b.count - a.count ||
        a.department.localeCompare(b.department)
    );
}

export function getAcademicYearDistribution(students) {
  const years = [
    { year: "1", label: "1st Year", count: 0 },
    { year: "2", label: "2nd Year", count: 0 },
    { year: "3", label: "3rd Year", count: 0 },
    { year: "4", label: "4th Year", count: 0 },
  ];

  return years.map((item) => ({
    ...item,
    count: students.filter(
      (student) => student.academicYear === item.year
    ).length,
  }));
}

export function getRecentRegistrations(
  students,
  limit = 5
) {
  return [...students]
    .sort(
      (a, b) =>
        new Date(b.createdAt) - new Date(a.createdAt)
    )
    .slice(0, limit);
}
