import { useLocation, useNavigate } from "react-router";
import Login from "./Login";
import TaskForm from "./TaskForm";

// /tasks/new. Same Lab 7 check as Dashboard: no token means show Login here.
export default function NewTask({ token, setToken, clearToken }) {
  const navigate = useNavigate();
  const location = useLocation();
  // Go back to the calendar if that's where the user came from, otherwise
  // the list. Only these two are allowed, so the state can't send the user
  // somewhere unexpected.
  const returnTo =
    location.state?.returnTo === "/calendar" ? "/calendar" : "/";

  if (token === undefined) {
    return <Login setToken={setToken} />;
  }

  return (
    <div className="task-form-page py-2">
      <h1 className="h2 mb-3">Add a task</h1>
      <TaskForm
        token={token}
        onUnauthorised={clearToken}
        // Go back to the list and pass a message for it to show in a Toast
        onSaved={(saved) => {
          void navigate(returnTo, {
            state: { message: `"${saved.title}" added.` },
          });
        }}
        onCancel={() => {
          void navigate(returnTo);
        }}
      />
    </div>
  );
}
