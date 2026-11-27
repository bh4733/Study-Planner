import { Link } from "react-router";
import { formatDate, daysUntil } from "../utils/dates";
import { statusLabel } from "../utils/status";

// Based on FoodItem from Lab 2: shows the details of one task
const TaskItem = ({ task, onDelete }) => {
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
      <p>
        <strong>Status:</strong> {statusLabel(task.status)}
      </p>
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
