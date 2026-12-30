
import {
  GraduationCap,
  ChartNoAxesColumn,
} from "lucide-react";

import {
  getAcademicYearDistribution,
} from "../utils/dashboardStats";

const yearColors = [
  "#2563eb",
  "#9333ea",
  "#16a34a",
  "#ea580c",
];

function AcademicYearChart({ students = [] }) {
  const distribution =
    getAcademicYearDistribution(students);

  const maxCount = Math.max(
    ...distribution.map((item) => item.count),
    1
  );

  return (
    <div className="analytics-card">
      <div className="analytics-card-header">
        <div className="analytics-icon academic-year-icon">
          <ChartNoAxesColumn size={24} />
        </div>

        <div>
          <h3>Academic Year Distribution</h3>
          <p>Student enrollment by academic year</p>
        </div>
      </div>

      {students.length === 0 ? (
        <div className="chart-empty-state">
          <GraduationCap size={42} />
          <h4>No academic year data</h4>
          <p>
            Register students to view academic year
            statistics.
          </p>
        </div>
      ) : (
        <>
          <div className="academic-year-chart">
            {distribution.map((item, index) => (
              <div
                className="year-chart-column"
                key={item.year}
                role="img"
                aria-label={`${item.label}: ${item.count} students`}
              >
                <div className="year-bar-area">
                  <div
                    className="year-bar"
                    title={`${item.count} students`}
                    style={{
                      height: `${
                        (item.count / maxCount) * 100
                      }%`,
                      backgroundColor: yearColors[index],
                    }}
                  >
                    <span className="year-bar-value">
                      {item.count}
                    </span>
                  </div>
                </div>

                <span className="year-chart-label">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          <div className="analytics-card-footer">
            <span>Total Students</span>
            <strong>{students.length}</strong>
          </div>
        </>
      )}
    </div>
  );
}

export default AcademicYearChart;
