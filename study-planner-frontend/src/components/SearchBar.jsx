import { status } from "../utils/status";

// Based on SearchBar from Lab 3. It holds no state of its own: every input
// shows a value from the parent and sends changes back through a handler.
const SearchBar = ({
  filterText,
  onFilterTextChange,
  moduleFilter,
  onModuleFilterChange,
  statusFilter,
  onStatusFilterChange,
  deadlineFilter,
  onDeadlineFilterChange,
  modules,
  onClear,
}) => {
  return (
    <form
      role="search"
      className="row g-2 align-items-end mb-3"
      // Pressing Enter in the search box shouldn't reload the page
      onSubmit={(e) => {
        e.preventDefault();
      }}
    >
      <div className="col-12 col-lg-4">
        <label htmlFor="search" className="form-label small mb-1">
          Search
        </label>
        <input
          id="search"
          className="form-control"
          type="search"
          placeholder="Title, description or module…"
          value={filterText}
          onChange={(e) => {
            onFilterTextChange(e.target.value);
          }}
        />
      </div>

      <div className="col-6 col-md-3 col-lg-2">
        <label htmlFor="module-filter" className="form-label small mb-1">
          Module
        </label>
        <select
          id="module-filter"
          className="form-select"
          value={moduleFilter}
          onChange={(e) => {
            onModuleFilterChange(e.target.value);
          }}
        >
          <option value="all">All modules</option>
          {modules.map((module) => (
            <option key={module} value={module}>
              {module}
            </option>
          ))}
        </select>
      </div>

      <div className="col-6 col-md-3 col-lg-2">
        <label htmlFor="status-filter" className="form-label small mb-1">
          Status
        </label>
        <select
          id="status-filter"
          className="form-select"
          value={statusFilter}
          onChange={(e) => {
            onStatusFilterChange(e.target.value);
          }}
        >
          <option value="all">Any status</option>
          <option value="not-completed">Not completed</option>
          {status.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="col-6 col-md-3 col-lg-2">
        <label htmlFor="deadline-filter" className="form-label small mb-1">
          Deadline
        </label>
        <select
          id="deadline-filter"
          className="form-select"
          value={deadlineFilter}
          onChange={(e) => {
            onDeadlineFilterChange(e.target.value);
          }}
        >
          <option value="all">Any time</option>
          <option value="overdue">Overdue</option>
          <option value="today">Due today</option>
          <option value="week">Next 7 days</option>
          <option value="month">Next 30 days</option>
        </select>
      </div>

      <div className="col-6 col-md-3 col-lg-2">
        <button
          type="button"
          className="btn btn-outline-secondary w-100"
          onClick={onClear}
        >
          Clear filters
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
