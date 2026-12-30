import {
  Users,
  Mail,
  Phone,
  SearchX,
  RotateCcw,
  Pencil,
  Trash2,
} from "lucide-react";

const avatarColors = [
  "#2563eb",
  "#9333ea",
  "#16a34a",
  "#ea580c",
  "#0891b2",
];

const yearLabels = {
  "1": "1st Year",
  "2": "2nd Year",
  "3": "3rd Year",
  "4": "4th Year",
};

function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();
}

function StudentTable({
  students,
  totalStudents = students.length,
  hasFilters = false,
  onClearFilters,
  onEditStudent,
  onDeleteStudent,
}) {
  // Empty state

  if (students.length === 0) {
    return (
      <div className="empty-state">
        {hasFilters ? (
          <>
            <SearchX size={48} />

            <h3>No matching students found</h3>

            <p>
              Try changing your search term or filters.
            </p>

            <button
              type="button"
              className="btn-secondary empty-clear-btn"
              onClick={onClearFilters}
            >
              <RotateCcw size={16} />
              Clear Filters
            </button>
          </>
        ) : (
          <>
            <Users size={48} />

            <h3>No student records found</h3>

            <p>
              Register a student to get started.
            </p>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="student-table-container">
      <div className="table-scroll">
        <table className="student-table">
          <thead>
            <tr>
              <th scope="col">Student Name</th>
              <th scope="col">Roll Number</th>
              <th scope="col">Contact Details</th>
              <th scope="col">Department</th>
              <th scope="col">Academic Year</th>
              <th scope="col">Section</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student, index) => {
              const color =
                avatarColors[index % avatarColors.length];

              return (
                <tr key={student.id}>
                  {/* Student identity */}

                  <td>
                    <div className="student-identity">
                      <div
                        className="student-avatar"
                        style={{
                          color,
                          backgroundColor: `${color}15`,
                        }}
                      >
                        {getInitials(student.fullName)}
                      </div>

                      <div>
                        <p className="student-name">
                          {student.fullName}
                        </p>

                        <span className="student-gender">
                          {student.gender}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Roll number */}

                  <td>
                    <span className="roll-number">
                      {student.rollNumber}
                    </span>
                  </td>

                  {/* Contact details */}

                  <td>
                    <div className="student-contact">
                      <span>
                        <Mail size={14} />
                        {student.email}
                      </span>

                      <span>
                        <Phone size={14} />
                        {student.phone}
                      </span>
                    </div>
                  </td>

                  {/* Department */}

                  <td>{student.department}</td>

                  {/* Academic year */}

                  <td>
                    <span className="year-badge">
                      {yearLabels[student.academicYear]}
                    </span>
                  </td>

                  {/* Section */}

                  <td>
                    <span className="section-badge">
                      {student.section}
                    </span>
                  </td>

                  {/* Student actions */}

                  <td>
                    <div className="student-actions">
                      {/* Edit button */}

                      <button
                        type="button"
                        className="action-btn edit-btn"
                        onClick={() =>
                          onEditStudent?.(student)
                        }
                        title="Edit student"
                        aria-label={`Edit ${student.fullName}`}
                      >
                        <Pencil size={16} />
                      </button>

                      {/* Delete button */}

                      <button
                        type="button"
                        className="action-btn delete-btn"
                        onClick={() =>
                          onDeleteStudent?.(student)
                        }
                        title="Delete student"
                        aria-label={`Delete ${student.fullName}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Table footer */}

      <div className="table-footer">
        Showing {students.length} of {totalStudents} students
      </div>
    </div>
  );
}

export default StudentTable;