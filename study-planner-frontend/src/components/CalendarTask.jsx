import { Link } from "react-router";
import { daysUntil } from "../utils/dates";
import { statusLabel } from "../utils/status";

// One task on the calendar. Clicking it opens the edit page, which brings
// the user back to the calendar afterwards.
const CalendarTask = ({ task }) => {
  const days = daysUntil(task.deadline);
  const completed = task.status === "completed";
  const overdue = days !== null && days < 0 && !completed;

  let className = `calendar-task calendar-priority-${String(task.priority)}`;
  if (completed) className += " is-completed";
  if (overdue) className += " is-overdue";

  return (
    <Link
      to={`/tasks/${String(task._id)}/edit`}
      state={{ returnTo: "/calendar" }}
      className={className}
      title={`${String(task.title)} (${String(task.module)})`}
    >
      {task.title}
      {/* Read out by screen readers; the colours give the same information visually */}
      <span className="visually-hidden">
        , {String(task.priority)} priority, {statusLabel(task.status)}
        {overdue ? ", overdue" : ""}
      </span>
    </Link>
  );
};

export default CalendarTask;
