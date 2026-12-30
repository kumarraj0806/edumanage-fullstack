
import {
  History,
  Users,
  ArrowRight,
  UserPlus,
  CalendarDays,
} from "lucide-react";

import { Link } from "react-router-dom";

import {
  getRecentRegistrations,
} from "../utils/dashboardStats";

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

function formatDate(date) {
  const registrationDate = new Date(date);

  if (Number.isNaN(registrationDate.getTime())) {
    return "Unknown date";
  }

  return registrationDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function RecentRegistrations({ students = [] }) {
  const recentStudents = getRecentRegistrations(
    students,
    5
  );

  return (
    <div className="analytics-card recent-registrations">
      <div className="recent-registrations-header">
        <div className="recent-header-title">
          <div className="analytics-icon recent-icon">
            <History size={24} />
          </div>

          <div>
            <h3>Recent Registrations</h3>
            <p>Latest students added to the system</p>
          </div>
        </div>

        <Link
          to="/students"
          className="view-all-link"
        >
          View All
          <ArrowRight size={17} />
        </Link>
      </div>

      {recentStudents.length === 0 ? (
        <div className="chart-empty-state">
          <Users size={46} />

          <h4>No students registered yet</h4>

          <p>
            Register your first student to get started.
          </p>

          <Link
            to="/register"
            className="btn-primary recent-register-btn"
          >
            <UserPlus size={18} />
            Register Student
          </Link>
        </div>
      ) : (
        <>
          <div className="recent-student-list">
            {recentStudents.map((student, index) => {
              const color =
                avatarColors[index % avatarColors.length];

              return (
                <div
                  className="recent-student-row"
                  key={student.id}
                  style={{
                    animationDelay: `${index * 70}ms`,
                  }}
                >
                  <div className="recent-student-identity">
                    <div
                      className="recent-student-avatar"
                      style={{
                        color,
                        backgroundColor: `${color}15`,
                      }}
                    >
                      {getInitials(student.fullName)}
                    </div>

                    <div className="recent-student-info">
                      <h4>{student.fullName}</h4>

                      <p>
                        {student.rollNumber}
                        {" · "}
                        {student.department}
                      </p>
                    </div>
                  </div>

                  <div className="recent-student-meta">
                    <span className="recent-year-badge">
                      {yearLabels[student.academicYear]}
                    </span>

                    <span className="recent-student-date">
                      <CalendarDays size={14} />
                      {formatDate(student.createdAt)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="analytics-card-footer">
            <span>
              Showing {recentStudents.length} of{" "}
              {students.length} registered students
            </span>

            <Link
              to="/students"
              className="recent-footer-link"
            >
              Manage Students
              <ArrowRight size={15} />
            </Link>
          </div>
        </>
      )}
    </div>
  );
}

export default RecentRegistrations;
