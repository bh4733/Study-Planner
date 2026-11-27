import { useState } from "react";
import SearchBar from "./SearchBar";
import TaskTable from "./TaskTable";
import { daysUntil } from "../utils/dates";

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

      {/* aria-live makes screen readers announce the new count as filters change */}
      <p className="text-muted small" aria-live="polite">
        Showing {filteredTasks.length} of {tasks.length} tasks
      </p>

      {filteredTasks.length > 0 ? (
        <TaskTable
          tasks={filteredTasks}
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
