export const initialFilters = {
  search: "",
  department: "",
  academicYear: "",
  section: "",
};

export function filterStudents(students, filters) {
  const searchTerm = filters.search.trim().toLowerCase();

  return students.filter((student) => {
    const matchesSearch =
      searchTerm === "" ||
      student.fullName.toLowerCase().includes(searchTerm) ||
      student.rollNumber.toLowerCase().includes(searchTerm) ||
      student.email.toLowerCase().includes(searchTerm);

    const matchesDepartment =
      filters.department === "" ||
      student.department === filters.department;

    const matchesYear =
      filters.academicYear === "" ||
      student.academicYear === filters.academicYear;

    const matchesSection =
      filters.section === "" ||
      student.section === filters.section;

    return (
      matchesSearch &&
      matchesDepartment &&
      matchesYear &&
      matchesSection
    );
  });
}

export function hasActiveFilters(filters) {
  return Object.values(filters).some(
    (value) => value.trim() !== ""
  );
}

export function getUniqueDepartments(students) {
  return [
    ...new Set(
      students.map((student) => student.department)
    ),
  ].sort();
}