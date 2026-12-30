import {
  Search,
  Filter,
  RotateCcw,
  X,
} from "lucide-react";

import {
  hasActiveFilters,
  initialFilters,
} from "../utils/studentFilters";

function StudentFilters({
  filters,
  onFilterChange,
  departments,
}) {
  const activeFilters = hasActiveFilters(filters);

  function handleChange(event) {
    const { name, value } = event.target;

    onFilterChange({
      ...filters,
      [name]: value,
    });
  }

  function clearSearch() {
    onFilterChange({
      ...filters,
      search: "",
    });
  }

  function clearFilters() {
    onFilterChange({ ...initialFilters });
  }

  return (
    <div className="student-filters">
      <div className="filter-header">
        <div className="filter-title">
          <Filter size={18} />
          <h3>Search & Filters</h3>
        </div>

        <button
          type="button"
          className="clear-filters-btn"
          onClick={clearFilters}
          disabled={!activeFilters}
        >
          <RotateCcw size={16} />
          Clear Filters
        </button>
      </div>

      <div className="search-container">
        <Search
          size={20}
          className="search-icon"
        />

        <input
          type="text"
          name="search"
          value={filters.search}
          onChange={handleChange}
          placeholder="Search by name, roll number, email or phone..."
          aria-label="Search students"
          autoComplete="off"
        />

        {filters.search && (
          <button
            type="button"
            className="clear-search-btn"
            onClick={clearSearch}
            aria-label="Clear search"
          >
            <X size={18} />
          </button>
        )}
      </div>

      <div className="filter-grid">
        <div className="filter-group">
          <label htmlFor="filter-department">
            Department
          </label>

          <select
            id="filter-department"
            name="department"
            value={filters.department}
            onChange={handleChange}
          >
            <option value="">
              All Departments
            </option>

            {departments.map((department) => (
              <option
                key={department}
                value={department}
              >
                {department}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="filter-year">
            Academic Year
          </label>

          <select
            id="filter-year"
            name="academicYear"
            value={filters.academicYear}
            onChange={handleChange}
          >
            <option value="">All Years</option>
            <option value="1">1st Year</option>
            <option value="2">2nd Year</option>
            <option value="3">3rd Year</option>
            <option value="4">4th Year</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="filter-section">
            Section
          </label>

          <select
            id="filter-section"
            name="section"
            value={filters.section}
            onChange={handleChange}
          >
            <option value="">All Sections</option>
            <option value="A">Section A</option>
            <option value="B">Section B</option>
            <option value="C">Section C</option>
            <option value="D">Section D</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default StudentFilters;
