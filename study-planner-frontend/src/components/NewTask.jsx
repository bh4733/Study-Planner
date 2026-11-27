import { useNavigate } from "react-router";
import Login from "./Login";
import TaskForm from "./TaskForm";

// /tasks/new. Same Lab 7 check as Dashboard: no token means show Login here.
export default function NewTask({ token, setToken, clearToken }) {
  const navigate = useNavigate();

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
          void navigate("/", { state: { message: `"${saved.title}" added.` } });
        }}
        onCancel={() => {
          void navigate("/");
        }}
      />
    </div>
  );
}
