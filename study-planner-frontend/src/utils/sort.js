// The ways the task list can be ordered. "module" is the original layout:
// grouped under module headings, soonest deadline first within each module.
export const sortOptions = [
  { value: "module", label: "Module" },
  { value: "deadline", label: "Deadline (soonest first)" },
  { value: "deadline-desc", label: "Deadline (latest first)" },
  { value: "priority", label: "Priority (high to low)" },
  { value: "title", label: "Title (A–Z)" },
];

// Lower number = shown first
const priorityRank = new Map([
  ["high", 0],
  ["medium", 1],
  ["low", 2],
]);

/**
 * @typedef {object} SortableTask
 * @property {string} title
 * @property {string} module
 * @property {string} deadline  YYYY-MM-DD
 * @property {string} priority
 */

// Deadlines are stored as "YYYY-MM-DD", so comparing them as text puts them
// in date order
/**
 * @param {SortableTask} a
 * @param {SortableTask} b
 */
const byDeadline = (a, b) => a.deadline.localeCompare(b.deadline);

/**
 * Returns a sorted copy of the tasks. sort() changes the array it's called
 * on, so the tasks are copied with spread first (Lab 1) to leave the
 * parent's array untouched.
 * @param {SortableTask[]} tasks
 * @param {string} sortBy  one of the sortOptions values
 */
export const sortTasks = (tasks, sortBy) => {
  const sorted = [...tasks];

  switch (sortBy) {
    case "module":
      return sorted.sort((a, b) => {
        const moduleOrder = a.module.localeCompare(b.module);
        return moduleOrder !== 0 ? moduleOrder : byDeadline(a, b);
      });
    case "deadline":
      return sorted.sort(byDeadline);
    case "deadline-desc":
      return sorted.sort((a, b) => byDeadline(b, a));
    case "priority":
      return sorted.sort((a, b) => {
        const priorityOrder =
          (priorityRank.get(a.priority) ?? 3) -
          (priorityRank.get(b.priority) ?? 3);
        // Same priority: the sooner deadline comes first
        return priorityOrder !== 0 ? priorityOrder : byDeadline(a, b);
      });
    case "title":
      // sensitivity "base" ignores capitals, so "essay" sorts next to "Essay"
      return sorted.sort((a, b) =>
        a.title.localeCompare(b.title, "en", { sensitivity: "base" }),
      );
    default:
      return sorted;
  }
};
