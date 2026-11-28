import { useState, useCallback, useEffect } from "react";
import { useLocation, useNavigate, useParams, Link } from "react-router";
import Login from "./Login";
import TaskForm from "./TaskForm";

// /tasks/:id/edit. Checks for a token first (Lab 7), then EditTaskForm
// loads the task and fills in the form.
export default function EditTask({ token, setToken, clearToken }) {
  if (token === undefined) {
    return <Login setToken={setToken} />;
  }
  return <EditTaskForm token={token} clearToken={clearToken} />;
}

function EditTaskForm({ token, clearToken }) {
  const { id } = useParams(); // the :id part of the URL
  const navigate = useNavigate();
  const location = useLocation();
  // Go back to the calendar if that's where the user came from, otherwise
  // the list. Only these two are allowed, so the state can't send the user
  // somewhere unexpected.
  const returnTo =
    location.state?.returnTo === "/calendar" ? "/calendar" : "/";
  const [status, setStatus] = useState("idle");
  const [task, setTask] = useState(null);

  // Same useCallback + useEffect fetch as Labs 5 and 7
  const fetchData = useCallback(() => {
    const url = `http://localhost:3000/api/tasks/${encodeURIComponent(id)}`;
    const settings = {
      method: "GET",
      headers: {
        Authorization: token,
      },
    };

    fetch(url, settings)
      .then((response) => {
        if (response.status === 401) {
          clearToken();
          throw new Error("Session expired");
        }
        // The server answers 404 for tasks that don't exist or belong to
        // someone else, so other users' tasks can't be opened here
        if (response.status === 404) {
          setStatus("notfound");
          return null;
        }
        return response.json();
      })
      .then((incomingData) => {
        if (incomingData === null) return;
        setTask(incomingData);
        setStatus("fetched");
      })
      .catch((/** @type {unknown} */ err) => {
        console.error(err);
        setStatus("error");
      });
  }, [id, token, clearToken]);

  useEffect(() => {
    // The "you might not need an effect" rules can't see that fetchData only
    // sets state later, inside fetch's .then(), so they mistake this for
    // setting state directly in the effect. Fetching data after the component
    // has rendered is exactly what useEffect is for (Labs 5 and 7).
    // eslint-disable-next-line react-you-might-not-need-an-effect/no-derived-state, react-you-might-not-need-an-effect/no-initialize-state
    fetchData();
  }, [fetchData]);

  if (status === "idle") return <p className="py-2">Loading task…</p>;

  if (status === "notfound") {
    return (
      <div className="py-2">
        <h1 className="h2">Task not found</h1>
        <p>It may have been deleted.</p>
        <Link to="/">Back to your tasks</Link>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="alert alert-danger my-2">
        There is currently an issue loading this task.{" "}
        <button
          type="button"
          className="btn btn-link p-0 align-baseline"
          onClick={fetchData}
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="task-form-page py-2">
      <h1 className="h2 mb-3">Edit task</h1>
      <TaskForm
        token={token}
        task={task}
        onUnauthorised={clearToken}
        onSaved={(saved) => {
          void navigate(returnTo, {
            state: { message: `"${saved.title}" saved.` },
          });
        }}
        onCancel={() => {
          void navigate(returnTo);
        }}
      />
    </div>
  );
}
