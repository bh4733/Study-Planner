import { toISODate } from "./dates";

// Weeks start on Monday, as is usual in the UK
export const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/**
 * The 1st of the month that `date` is in
 * @param {Date} date
 */
export const startOfMonth = (date) =>
  new Date(date.getFullYear(), date.getMonth(), 1);

// new Date() rolls over by itself: month 12 becomes January of the next year,
// and month -1 becomes December of the year before
/**
 * @param {Date} date
 * @param {number} months
 */
export const addMonths = (date, months) =>
  new Date(date.getFullYear(), date.getMonth() + months, 1);

/**
 * Every day shown on a month's calendar, split into weeks of 7.
 * Includes the days from the previous and next months that fill the first
 * and last weeks, so every week is complete.
 * @param {Date} monthStart  the 1st of the month
 * @returns {Date[][]}
 */
export const buildMonthGrid = (monthStart) => {
  const year = monthStart.getFullYear();
  const month = monthStart.getMonth();

  // getDay() is 0 for Sunday, so shift it to make Monday 0 and Sunday 6
  const blanksBefore = (monthStart.getDay() + 6) % 7;
  // Day 0 of next month is the last day of this month
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cellCount = Math.ceil((blanksBefore + daysInMonth) / 7) * 7;

  // Same trick as createArray in Lab 8: [...Array(n)] gives n slots to map over
  const days = [...Array(cellCount)].map(
    (_, i) => new Date(year, month, 1 - blanksBefore + i),
  );

  const weeks = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }
  return weeks;
};

/**
 * Groups tasks by their deadline so each day can look up its tasks quickly.
 * @param {{ deadline: string }[]} tasks
 */
export const groupByDeadline = (tasks) => {
  /** @type {Map<string, any[]>} */
  const groups = new Map();
  tasks.forEach((task) => {
    groups.set(task.deadline, [...(groups.get(task.deadline) ?? []), task]);
  });
  return groups;
};

export { toISODate };
