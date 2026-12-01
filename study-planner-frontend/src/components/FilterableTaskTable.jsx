import { useState } from "react";
import SearchBar from "./SearchBar";
import TaskTable from "./TaskTable";
import { daysUntil } from "../utils/dates";
import { sortOptions, sortTasks } from "../utils/sort";

// Does this task's deadline fall in the chosen range?
const matchesDeadline = (task, deadlineFilter) => {
  const days = daysUntil(task.deadline); // negative = in the past
  if (days === null) return deadlineFilter === "all";

  switch (deadlineFilter) {
    case "overdue":
      return days < 0 && task.status !== "completed";
    case "today":
      return days === 0;
    case "week":
      return days >= 0 && days <= 7;
    case "month":
      return days >= 0 && days <= 30;
    default:
      return true;
  }
};

// Based on FilterableMenuTable from Lab 3: this parent holds the search and
// filter state, passes it to SearchBar to display, and filters the tasks
// before passing them to the table.
const FilterableTaskTable = ({
  tasks,
  onDelete,
  onStatusChange,
  updatingId,
}) => {
  const [filterText, setFilterText] = useState("");
  const [moduleFilter, setModuleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [deadlineFilter, setDeadlineFilter] = useState("all");
  const [sortBy, setSortBy] = useState("module");

  // One entry per module for the Module dropdown: map() picks out each
  // task's module, a Set removes duplicates, and spread turns it back into
  // an array that can be sorted (Lab 1)
  const modules = [...new Set(tasks.map((task) => task.module))].sort();

  const searchText = filterText.trim().toLowerCase();

  // Lab 3 searched the name; here title, description and module are all searched
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      searchText === "" ||
      [task.title, task.description, task.module].some((field) =>
        String(field ?? "").toLowerCase().includes(searchText),
      );

    const matchesModule =
      moduleFilter === "all" || task.module === moduleFilter;

    const matchesStatus =
      statusFilter === "all" ||
      task.status === statusFilter ||
      (statusFilter === "not-completed" && task.status !== "completed");

    return (
      matchesSearch &&
      matchesModule &&
      matchesStatus &&
      matchesDeadline(task, deadlineFilter)
    );
  });

  // Filter first, then sort what's left
  const sortedTasks = sortTasks(filteredTasks, sortBy);

  const clearFilters = () => {
    setFilterText("");
    setModuleFilter("all");
    setStatusFilter("all");
    setDeadlineFilter("all");
  };

  return (
    <div>
      <SearchBar
        filterText={filterText}
        onFilterTextChange={setFilterText}
        moduleFilter={moduleFilter}
        onModuleFilterChange={setModuleFilter}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        deadlineFilter={deadlineFilter}
        onDeadlineFilterChange={setDeadlineFilter}
        modules={modules}
        onClear={clearFilters}
      />

      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        {/* aria-live makes screen readers announce the new count as filters change */}
        <p className="text-muted small mb-0" aria-live="polite">
          Showing {filteredTasks.length} of {tasks.length} tasks
        </p>

        {/* Controlled select (Lab 3), like the filters. Sorting is kept
            apart from the filters because it changes the order, not which
            tasks are shown, so "Clear filters" leaves it as it is. */}
        <div className="d-flex align-items-center gap-2">
          <label htmlFor="sort-by" className="small text-muted text-nowrap">
            Sort by
          </label>
          <select
            id="sort-by"
            className="form-select form-select-sm w-auto"
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
            }}
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filteredTasks.length > 0 ? (
        <TaskTable
          tasks={sortedTasks}
          groupByModule={sortBy === "module"}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
          updatingId={updatingId}
        />
      ) : (
        <div className="text-center py-5 border rounded">
          <h2 className="h5">No tasks match your search</h2>
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={clearFilters}
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
};

export default FilterableTaskTable;
