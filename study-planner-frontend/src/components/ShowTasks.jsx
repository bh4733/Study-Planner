import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import Toast from "react-bootstrap/Toast";
import ToastContainer from "react-bootstrap/ToastContainer";
import useFetchData from "./useFetchData";
import FilterableTaskTable from "./FilterableTaskTable";
import WorkloadSummary from "./WorkloadSummary";
import DeleteTaskModal from "./DeleteTaskModal";
import { statusLabel } from "../utils/status";

// Based on ShowData from Labs 5 and 6
const ShowTasks = ({ token, user, onUnauthorised }) => {
  const { status, tasks, fetchData, replaceTask } = useFetchData(
    token,
    onUnauthorised,
  );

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

  // The id of the task whose status is being saved, so its dropdown can be
  // disabled until the server answers
  const [updatingId, setUpdatingId] = useState(null);

  // Lab 4 pattern: the parent owns the handler and passes it down as a prop.
  // The request itself follows Lab 6 (fetch with a method, headers and body).
  /**
   * @param {{ _id: string, title: string }} task
   * @param {string} newStatus
   */
  const changeStatus = (task, newStatus) => {
    setUpdatingId(task._id);

    fetch(
      `http://localhost:3000/api/tasks/${encodeURIComponent(task._id)}/status`,
      {
        method: "PATCH",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify({ status: newStatus }),
      },
    )
      .then((response) => {
        if (response.status === 401) {
          onUnauthorised();
          throw new Error("Session expired");
        }
        return response.json();
      })
      .then((incomingData) => {
        setUpdatingId(null);
        if (incomingData.error !== undefined) {
          setMessage(`Couldn't update "${task.title}". Please try again.`);
        } else {
          replaceTask(incomingData); // the server sends back the updated task
          setMessage(`"${task.title}" marked as ${statusLabel(newStatus)}.`);
        }
        setShowMessage(true);
      })
      .catch((/** @type {unknown} */ err) => {
        console.error(err);
        setUpdatingId(null);
        setMessage("Can't reach the server. Check that it's running.");
        setShowMessage(true);
      });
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
        Here&apos;s everything on your plate. Use the filters and sort options
        to focus on what&apos;s next.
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
        <WorkloadSummary tasks={tasks} />
      )}

      {status === "fetched" && tasks.length > 0 && (
        <FilterableTaskTable
          tasks={tasks}
          onDelete={setTaskToDelete}
          onStatusChange={changeStatus}
          updatingId={updatingId}
        />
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

      {/* "fixed" pins it to the corner of the screen, not the page, so it
          never sits on top of the task list */}
      <ToastContainer
        position="bottom-end"
        containerPosition="fixed"
        className="p-3"
      >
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
