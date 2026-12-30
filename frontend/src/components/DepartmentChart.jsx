
import { ChartNoAxesColumn, BookOpen } from "lucide-react";

import {
  getDepartmentDistribution,
} from "../utils/dashboardStats";

const departmentColors = [
  "#2563eb",
  "#9333ea",
  "#16a34a",
  "#ea580c",
  "#0891b2",
  "#db2777",
  "#4f46e5",
  "#ca8a04",
];

function DepartmentChart({ students = [] }) {
  const distribution = getDepartmentDistribution(students);

  return (
    <div className="analytics-card">
      <div className="analytics-card-header">
        <div className="analytics-icon department-icon">
          <ChartNoAxesColumn size={24} />
        </div>

        <div>
          <h3>Department Distribution</h3>
          <p>Student enrollment across departments</p>
        </div>
      </div>

      {distribution.length === 0 ? (
        <div className="chart-empty-state">
          <BookOpen size={42} />
          <h4>No department data</h4>
          <p>Register students to view department statistics.</p>
        </div>
      ) : (
        <>
          <div className="department-chart">
            {distribution.map((item, index) => (
              <div
                className="department-chart-item"
                key={item.department}
              >
                <div className="department-chart-label">
                  <span className="department-name">
                    {item.department}
                  </span>

                  <span className="department-count">
                    {item.count}{" "}
                    {item.count === 1 ? "student" : "students"}
                    {" · "}
                    {item.percentage}%
                  </span>
                </div>

                <div
                  className="department-progress-track"
                  role="progressbar"
                  aria-label={item.department}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={item.percentage}
                >
                  <div
                    className="department-progress-fill"
                    style={{
                      width: `${(item.count / students.length) * 100}%`,
                      backgroundColor:
                        departmentColors[
                          index % departmentColors.length
                        ],
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="analytics-card-footer">
            <span>Total Departments</span>
            <strong>{distribution.length}</strong>
          </div>
        </>
      )}
    </div>
  );
}

export default DepartmentChart;
