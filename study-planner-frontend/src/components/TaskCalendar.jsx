import { useState } from "react";
import CalendarTask from "./CalendarTask";
import { formatDate, todayISO } from "../utils/dates";
import {
  WEEKDAYS,
  startOfMonth,
  addMonths,
  buildMonthGrid,
  groupByDeadline,
  toISODate,
} from "../utils/calendar";

// A month view of the tasks. On larger screens it's a table with a column
// per weekday (tables were used for the menu in Lab 2). On phones seven
// columns are too narrow, so the same tasks are listed day by day instead.
const TaskCalendar = ({ tasks }) => {
  // The month being shown, stored as its 1st day
  const [monthStart, setMonthStart] = useState(() => startOfMonth(new Date()));

  const weeks = buildMonthGrid(monthStart);
  const tasksByDate = groupByDeadline(tasks);
  const today = todayISO();
  const monthLabel = monthStart.toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
  });

  const isInMonth = (day) => day.getMonth() === monthStart.getMonth();

  // Days in this month that have at least one task, for the phone list.
  // flat() joins the weeks into one list of days (Lab 1 array methods).
  const daysWithTasks = weeks
    .flat()
    .filter((day) => isInMonth(day) && tasksByDate.has(toISODate(day)));

  // reduce() adds up the tasks on those days (Lab 1)
  const taskCount = daysWithTasks.reduce(
    (total, day) => total + (tasksByDate.get(toISODate(day))?.length ?? 0),
    0,
  );

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
        <h2 className="h4 mb-0" aria-live="polite">
          {monthLabel}
        </h2>
        <div className="btn-group" role="group" aria-label="Change month">
          <button
            type="button"
            className="btn btn-outline-secondary"
            aria-label="Previous month"
            onClick={() => {
              setMonthStart((current) => addMonths(current, -1));
            }}
          >
            ‹
          </button>
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={() => {
              setMonthStart(startOfMonth(new Date()));
            }}
          >
            Today
          </button>
          <button
            type="button"
            className="btn btn-outline-secondary"
            aria-label="Next month"
            onClick={() => {
              setMonthStart((current) => addMonths(current, 1));
            }}
          >
            ›
          </button>
        </div>
      </div>
      <p className="text-muted small">
        {taskCount} {taskCount === 1 ? "task" : "tasks"} due in {monthLabel}
      </p>

      {/* Tablets and larger: month grid */}
      <div className="d-none d-md-block">
        <table className="table table-bordered calendar-table">
          <caption className="visually-hidden">
            Tasks due in {monthLabel}
          </caption>
          <thead>
            <tr>
              {WEEKDAYS.map((weekday) => (
                <th key={weekday} scope="col" className="text-center small">
                  {weekday}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {weeks.map((week) => (
              <tr key={toISODate(week[0])}>
                {week.map((day) => {
                  const iso = toISODate(day);
                  const isToday = iso === today;
                  let className = "calendar-day";
                  if (!isInMonth(day)) className += " is-other-month";
                  if (isToday) className += " is-today";

                  return (
                    <td
                      key={iso}
                      className={className}
                      aria-current={isToday ? "date" : undefined}
                    >
                      <div className="calendar-day-number">{day.getDate()}</div>
                      {(tasksByDate.get(iso) ?? []).map((task) => (
                        <CalendarTask key={task._id} task={task} />
                      ))}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Phones: one heading per day that has tasks */}
      <div className="d-md-none calendar-list">
        {daysWithTasks.length === 0 ? (
          <p className="text-center py-4 border rounded">
            No deadlines in {monthLabel}.
          </p>
        ) : (
          <ul className="list-unstyled">
            {daysWithTasks.map((day) => {
              const iso = toISODate(day);
              return (
                <li key={iso} className="mb-3">
                  <h3 className="h6 mb-1">
                    {formatDate(iso)}
                    {iso === today ? " (today)" : ""}
                  </h3>
                  {(tasksByDate.get(iso) ?? []).map((task) => (
                    <CalendarTask key={task._id} task={task} />
                  ))}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
};

export default TaskCalendar;
