import Accordion from "react-bootstrap/Accordion";
import Badge from "react-bootstrap/Badge";
import TaskItem from "./TaskItem";
import ModuleRow from "./ModuleRow";
import { formatDate } from "../utils/dates";
import { priorityColour } from "../utils/priority";
import { statusLabel, statusColour } from "../utils/status";

// Based on MenuTable from Lab 2: sort by module, push a heading row each
// time the module changes, then one Accordion item per task
const TaskTable = ({ tasks, onDelete, onStatusChange, updatingId }) => {
  const rows = [];
  let lastModule = null;

  // Copy before sorting: sort() changes the array in place, and tasks
  // belongs to the parent. The server already sends tasks in deadline
  // order, and sort() keeps that order within each module.
  const sortedTasks = [...tasks].sort((a, b) =>
    a.module.localeCompare(b.module),
  );

  sortedTasks.forEach((task) => {
    if (task.module !== lastModule) {
      rows.push(<ModuleRow module={task.module} key={`module-${String(task.module)}`} />);
    }
    rows.push(
      <Accordion.Item eventKey={task._id} key={task._id}>
        <Accordion.Header>
          <div className="d-flex flex-wrap align-items-center gap-2 w-100 me-3">
            <span className="fw-semibold">{task.title}</span>
            <Badge bg={priorityColour[task.priority] ?? "secondary"}>
              {task.priority} priority
            </Badge>
            <Badge
              bg={statusColour[task.status] ?? "light"}
              text={task.status === "not-started" ? "dark" : undefined}
            >
              {statusLabel(task.status)}
            </Badge>
            <small className="text-muted ms-md-auto">
              Due {formatDate(task.deadline)}
            </small>
          </div>
        </Accordion.Header>
        <Accordion.Body>
          <TaskItem
            task={task}
            onDelete={onDelete}
            onStatusChange={onStatusChange}
            isUpdating={updatingId === task._id}
          />
        </Accordion.Body>
      </Accordion.Item>,
    );
    lastModule = task.module;
  });

  return <Accordion alwaysOpen>{rows}</Accordion>;
};

export default TaskTable;
