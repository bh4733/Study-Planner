import Accordion from "react-bootstrap/Accordion";
import Badge from "react-bootstrap/Badge";
import TaskItem from "./TaskItem";
import ModuleRow from "./ModuleRow";
import { formatDate } from "../utils/dates";
import { priorityColour } from "../utils/priority";
import { statusLabel, statusColour } from "../utils/status";

// Based on MenuTable from Lab 2: one Accordion item per task, with a heading
// row pushed each time the module changes. The tasks arrive already sorted
// by FilterableTaskTable; headings are only added when they're sorted by
// module, because with any other order the same module would appear in
// several places.
const TaskTable = ({
  tasks,
  groupByModule = true,
  onDelete,
  onStatusChange,
  updatingId,
}) => {
  const rows = [];
  let lastModule = null;

  tasks.forEach((task) => {
    if (groupByModule && task.module !== lastModule) {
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
