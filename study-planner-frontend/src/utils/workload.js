import { daysUntil } from "./dates";

// The calculations behind the workload summary. They only use array methods
// from Lab 1 (filter, reduce, map), so they're kept apart from the component
// that displays them.

/**
 * @typedef {object} WorkloadTask
 * @property {string} module
 * @property {string} status
 * @property {string} deadline
 * @property {number} [estimatedHours]
 */

/** @param {WorkloadTask} task */
const isCompleted = (task) => task.status === "completed";

/**
 * Estimated hours still to do: adds up the hours on every unfinished task.
 * @param {WorkloadTask[]} tasks
 * @returns {number}
 */
export const hoursLeft = (tasks) =>
  tasks
    .filter((task) => !isCompleted(task))
    .reduce((total, task) => total + (task.estimatedHours ?? 0), 0);

/**
 * Unfinished tasks due between today and 7 days from now
 * @param {WorkloadTask[]} tasks
 */
export const countDueThisWeek = (tasks) =>
  tasks.filter((task) => {
    const days = daysUntil(task.deadline);
    return !isCompleted(task) && days !== null && days >= 0 && days <= 7;
  }).length;

/**
 * Unfinished tasks whose deadline has passed
 * @param {WorkloadTask[]} tasks
 */
export const countOverdue = (tasks) =>
  tasks.filter((task) => {
    const days = daysUntil(task.deadline);
    return !isCompleted(task) && days !== null && days < 0;
  }).length;

/**
 * One summary per module: how many tasks it has, how many are done, the
 * percentage complete and the hours left.
 * @param {WorkloadTask[]} tasks
 */
export const summariseByModule = (tasks) => {
  // A Set keeps one copy of each module name; spread turns it back into an
  // array so it can be sorted and mapped (Lab 1)
  const modules = [...new Set(tasks.map((task) => task.module))].sort();

  return modules.map((module) => {
    const moduleTasks = tasks.filter((task) => task.module === module);
    const done = moduleTasks.filter(isCompleted).length;
    return {
      module,
      total: moduleTasks.length,
      done,
      percent: Math.round((done / moduleTasks.length) * 100),
      hoursLeft: hoursLeft(moduleTasks),
    };
  });
};
