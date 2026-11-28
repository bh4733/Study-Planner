import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import Toast from "react-bootstrap/Toast";
import ToastContainer from "react-bootstrap/ToastContainer";
import useFetchData from "./useFetchData";
import TaskCalendar from "./TaskCalendar";

// Loads the tasks the same way as the list page (Lab 5 custom hook) and
// shows them on the calendar
const ShowCalendar = ({ token, onUnauthorised }) => {
  const { status, tasks, fetchData } = useFetchData(token, onUnauthorised);

  // The checkbox from the Lab 3 task ("show unavailable items"), used here
  // to hide tasks that are already done
  const [hideCompleted, setHideCompleted] = useState(false);
  const visibleTasks = hideCompleted
    ? tasks.filter((task) => task.status !== "completed")
    : tasks;

  // Message from the task form after saving (Lab 6 Toast), as on the list page
  const location = useLocation();
  const navigate = useNavigate();
  const message = location.state?.message;
  const [showMessage, setShowMessage] = useState(() =>
    Boolean(location.state?.message),
  );
  const closeMessage = () => {
    setShowMessage(false);
    void navigate(".", { replace: true, state: null });
  };

  return (
    <div className="py-2">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <h1 className="h2 mb-0">Calendar</h1>
        <Link
          to="/tasks/new"
          state={{ returnTo: "/calendar" }}
          className="btn btn-primary"
        >
          + Add task
        </Link>
      </div>

      <div className="form-check mb-3">
        <input
          id="hide-completed"
          className="form-check-input"
          type="checkbox"
          checked={hideCompleted}
          onChange={(e) => {
            setHideCompleted(e.target.checked);
          }}
        />
        <label className="form-check-label" htmlFor="hide-completed">
          Hide completed tasks
        </label>
      </div>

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

      {status === "fetched" && <TaskCalendar tasks={visibleTasks} />}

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

export default ShowCalendar;
