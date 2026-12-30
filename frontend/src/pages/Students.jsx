
import { useEffect, useState } from "react";
import { listStudents } from "../services/studentApi.js";

import {
  UserPlus,
  Users,
} from "lucide-react";

import { Link } from "react-router-dom";

import StudentTable from "../components/StudentTable";
import StudentFilters from "../components/StudentFilters";
import EditStudentModal from "../components/EditStudentModal";
import DeleteStudentModal from "../components/DeleteStudentModal";

import {
  initialFilters,
  getUniqueDepartments,
  hasActiveFilters,
} from "../utils/studentFilters";

import "../styles/students.css";
import "../styles/forms.css";

function Students({
  students,
  onUpdateStudent,
  onDeleteStudent,
}) {
  const [filters, setFilters] = useState({
    ...initialFilters,
  });

  const [selectedStudent, setSelectedStudent] =
    useState(null);

  const [studentToDelete, setStudentToDelete] =
    useState(null);

  const [searchResult, setSearchResult] = useState(null);
  const [retry, setRetry] = useState(0);

  const departments = getUniqueDepartments(students);
  const activeFilters = hasActiveFilters(filters);
  const isCurrent = searchResult?.filters === filters &&
    searchResult?.students === students && searchResult?.retry === retry;
  const searchLoading = activeFilters && !isCurrent;
  const searchError = activeFilters && isCurrent ? searchResult.error : "";

  useEffect(() => {
    if (!activeFilters) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      const snapshot = { filters, students, retry };
      try {
        const records = await listStudents(filters, controller.signal);
        if (!controller.signal.aborted) setSearchResult({ ...snapshot, records, error: "" });
      } catch (error) {
        if (error.name !== "AbortError" && !controller.signal.aborted) {
          setSearchResult({ ...snapshot, records: [], error: error.message });
        }
      }
    }, 250);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [filters, activeFilters, students, retry]);

  const filteredStudents = activeFilters && isCurrent ? searchResult.records : students;

  function handleFilterChange(updatedFilters) {
    setFilters(updatedFilters);
  }

  // Reset all filters
  function handleClearFilters() {
    handleFilterChange({ ...initialFilters });
  }

  // Open edit modal
  function handleEditStudent(student) {
    setSelectedStudent(student);
  }

  // Close edit modal
  function handleCloseModal() {
    setSelectedStudent(null);
  }

  // Open delete confirmation modal
  function handleDeleteClick(student) {
    setStudentToDelete(student);
  }

  // Close delete confirmation modal
  function handleCloseDeleteModal() {
    setStudentToDelete(null);
  }

  return (
    <section className="page">
      <div className="section-heading">
        <h2>Manage Students</h2>

        <p>
          View and manage registered student records.
        </p>
      </div>

      {/* Student records toolbar */}

      <div className="students-toolbar">
        <div className="students-toolbar-title">
          <div className="students-toolbar-icon">
            <Users size={24} />
          </div>

          <div>
            <h3>Student Records</h3>

            <p>
              {students.length} registered{" "}
              {students.length === 1
                ? "student"
                : "students"}
            </p>
          </div>
        </div>

        <Link
          to="/register"
          className="btn-primary"
        >
          <UserPlus size={18} />

          Add Student
        </Link>
      </div>

      {/* Search and filters */}

      <StudentFilters
        filters={filters}
        onFilterChange={handleFilterChange}
        departments={departments}
      />

      {/* Filter results */}

      <div
        className="filter-results"
        role="status"
        aria-live="polite"
      >
        <p>
          {searchError ? "Search unavailable" : searchLoading ? "Searching…" : <>Showing{" "}
          <strong>{filteredStudents.length}</strong>
          {" "}of{" "}
          <strong>{students.length}</strong>
          {" "}students</>}
        </p>

        {activeFilters && (
          <span className="active-filter-label">
            Filters applied
          </span>
        )}
      </div>

      {/* Student records table */}

      {activeFilters && searchError ? (
        <div className="validation-alert" role="alert">{searchError} <button type="button" className="btn-secondary" onClick={() => setRetry(value => value + 1)}>Retry</button></div>
      ) : activeFilters && searchLoading ? (
        <div className="api-loading" role="status"><span className="api-spinner" /> Searching MySQL…</div>
      ) : (
      <StudentTable
        students={filteredStudents}
        totalStudents={students.length}
        hasFilters={activeFilters}
        onClearFilters={handleClearFilters}
        onEditStudent={handleEditStudent}
        onDeleteStudent={handleDeleteClick}
      />
      )}

      {/* Edit student modal */}

      <EditStudentModal
        student={selectedStudent}
        isOpen={Boolean(selectedStudent)}
        onClose={handleCloseModal}
        onUpdateStudent={onUpdateStudent}
      />

      {/* Delete confirmation modal */}

      <DeleteStudentModal
        key={studentToDelete?.id || "closed"}
        student={studentToDelete}
        isOpen={Boolean(studentToDelete)}
        onClose={handleCloseDeleteModal}
        onDeleteStudent={onDeleteStudent}
      />
    </section>
  );
}

export default Students;
