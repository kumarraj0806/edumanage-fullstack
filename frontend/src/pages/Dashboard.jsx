
import {
  Users,
  UserPlus,
  BookOpen,
  GraduationCap,
} from "lucide-react";

import StatCard from "../components/StatCard";
import DepartmentChart from "../components/DepartmentChart";
import AcademicYearChart from "../components/AcademicYearChart";
import RecentRegistrations from "../components/RecentRegistrations";

import { getDashboardStats } from "../utils/dashboardStats";

import "../styles/dashboard.css";
import "../styles/forms.css";

function Dashboard({ students = [] }) {
  const stats = getDashboardStats(students);

  return (
    <section className="dashboard">
      <div className="section-heading">
        <h2>Dashboard Overview</h2>
        <p>Monitor and manage your student information.</p>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Total Students"
          value={stats.totalStudents}
          icon={Users}
          color="#2563eb"
        />

        <StatCard
          title="New Registrations (7 Days)"
          value={stats.newRegistrations}
          icon={UserPlus}
          color="#16a34a"
        />

        <StatCard
          title="Departments"
          value={stats.totalDepartments}
          icon={BookOpen}
          color="#9333ea"
        />

        <StatCard
          title="Academic Years"
          value={stats.totalAcademicYears}
          icon={GraduationCap}
          color="#ea580c"
        />
      </div>

      <div className="analytics-grid">
        <DepartmentChart students={students} />

        <AcademicYearChart students={students} />
      </div>

      <RecentRegistrations students={students} />
    </section>
  );
}

export default Dashboard;
