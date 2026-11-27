import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import Toast from "react-bootstrap/Toast";
import ToastContainer from "react-bootstrap/ToastContainer";
import useFetchData from "./useFetchData";
import TaskTable from "./TaskTable";
import DeleteTaskModal from "./DeleteTaskModal";

// Based on ShowData from Labs 5 and 6
const ShowTasks = ({ token, user, onUnauthorised }) => {
  const { status, tasks, fetchData } = useFetchData(token, onUnauthorised);

  // The task form sends a message here after saving (Lab 6 Toast).
  // Deleting a task also shows a message, so it's kept in state.
  const location = useLocation();
  const navigate = useNavigate();
  const [message, setMessage] = useState(() => location.state?.message);
  const [showMessage, setShowMessage] = useState(() =>
    Boolean(location.state?.message),
  );

  // The task waiting for the user to confirm it should be deleted
  const [taskToDelete, setTaskToDelete] = useState(null);

  /** @param {string} title */
  const handleDeleted = (title) => {
    setTaskToDelete(null);
    setMessage(`"${title}" deleted.`);
    setShowMessage(true);
    fetchData(); // reload the list from the server
  };

  const closeMessage = () => {
    setShowMessage(false);
    // Clear the message from history so a page refresh doesn't show it again
    void navigate(".", { replace: true, state: null });
  };

  return (
    <div className="py-2">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
        <h1 className="h2 mb-0">Hi {user?.username}</h1>
        <Link to="/tasks/new" className="btn btn-primary">
          + Add task
        </Link>
      </div>
      <p className="text-muted mt-2">
        Here&apos;s everything on your plate, grouped by module with the soonest
        deadline first.
      </p>

      {status === "idle" && <p>Loading your tasks…</p>}

      {status === "error" && (
        <div className="alert alert-danger">
          There is currently an issue displaying your tasks.{" "}
          <button
            type="button"
            className="btn btn-link p-0 align-baseline"
            onClick={fetchData}
          >
            Try again
          </button>
        </div>
      )}

      {status === "fetched" && tasks.length === 0 && (
        <div className="text-center py-5 border rounded">
          <h2 className="h4">No tasks yet</h2>
          <p>Add your first study task to start planning.</p>
          <Link to="/tasks/new" className="btn btn-primary">
            Add a task
          </Link>
        </div>
      )}

      {status === "fetched" && tasks.length > 0 && (
        <TaskTable tasks={tasks} onDelete={setTaskToDelete} />
      )}

      <DeleteTaskModal
        token={token}
        task={taskToDelete}
        onClose={() => {
          setTaskToDelete(null);
        }}
        onDeleted={handleDeleted}
        onUnauthorised={onUnauthorised}
      />

      <ToastContainer position="bottom-end" className="p-3">
        <Toast onClose={closeMessage} show={showMessage} delay={3000} autohide>
          <Toast.Header>
            <strong className="me-auto">Study Planner</strong>
          </Toast.Header>
          <Toast.Body>{message}</Toast.Body>
        </Toast>
      </ToastContainer>
    </div>
  );
};

export default ShowTasks;
