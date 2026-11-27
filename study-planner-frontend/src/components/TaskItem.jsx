import { Link } from "react-router";
import { formatDate, daysUntil } from "../utils/dates";
import { status } from "../utils/status";

// Based on FoodItem from Lab 2: shows the details of one task
const TaskItem = ({ task, onDelete, onStatusChange, isUpdating }) => {
  const days = daysUntil(task.deadline);
  const overdue = days !== null && days < 0 && task.status !== "completed";

  return (
    <div className={overdue ? "task-overdue ps-3" : ""}>
      {task.description !== "" && <p>{task.description}</p>}
      <p className="mb-1">
        <strong>Due:</strong>{" "}
        <time dateTime={task.deadline}>{formatDate(task.deadline)}</time>
        {overdue && <strong className="text-danger"> · Overdue</strong>}
      </p>
      {/* Controlled select (Lab 3): its value always comes from the task,
          and choosing an option calls the parent's handler */}
      <div className="d-flex align-items-center gap-2 mb-3">
        <label htmlFor={`status-${String(task._id)}`} className="fw-bold">
          Status:
        </label>
        <select
          id={`status-${String(task._id)}`}
          className="form-select form-select-sm w-auto"
          value={task.status}
          disabled={isUpdating}
          onChange={(e) => {
            onStatusChange(task, e.target.value);
          }}
        >
          {status.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {isUpdating === true && <small className="text-muted">Saving…</small>}
      </div>
      <div className="d-flex gap-2">
        <Link
          to={`/tasks/${String(task._id)}/edit`}
          className="btn btn-outline-primary btn-sm"
        >
          Edit
        </Link>
        <button
          type="button"
          className="btn btn-outline-danger btn-sm"
          onClick={() => {
            onDelete(task);
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
