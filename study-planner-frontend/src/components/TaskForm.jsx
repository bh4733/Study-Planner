import { useState } from "react";
import Alert from "react-bootstrap/Alert";
import { formatDateForInput, todayISO } from "../utils/dates";
import { priority } from "../utils/priority";
import { status } from "../utils/status";

// Follows the Lab 6 SubmitOrder pattern: one piece of state per field and a
// handler that sends the data to the server with fetch.
// Pass a task to edit it; leave it out to create a new one.
// Used by NewTask (/tasks/new) and EditTask (/tasks/:id/edit).

// JSDoc types: plain JavaScript comments that tell the editor and the linter
// what shape a task and the props are. They don't change how the code runs.
/**
 * @typedef {object} Task
 * @property {string} _id
 * @property {string} title
 * @property {string} module
 * @property {string} description
 * @property {string} deadline     YYYY-MM-DD
 * @property {string} priority     "low" | "medium" | "high"
 * @property {string} status       "not-started" | "underway" | "completed"
 * @property {number} estimatedHours
 */

/**
 * @param {object} props
 * @param {string} props.token
 * @param {Task | null} [props.task]   the task to edit; leave out to create one
 * @param {(saved: Task) => void} [props.onSaved]
 * @param {() => void} [props.onCancel]
 * @param {() => void} [props.onUnauthorised]
 */
const TaskForm = ({ token, task = null, onSaved, onCancel, onUnauthorised }) => {
  const [title, setTitle] = useState(task?.title ?? "");
  const [module, setModule] = useState(task?.module ?? "");
  const [description, setDescription] = useState(task?.description ?? "");
  const [deadline, setDeadline] = useState(
    () => formatDateForInput(task?.deadline) || todayISO(),
  );
  const [taskPriority, setTaskPriority] = useState(task?.priority ?? "medium");
  const [taskStatus, setTaskStatus] = useState(task?.status ?? "not-started");
  const [estimatedHours, setEstimatedHours] = useState(
    task?.estimatedHours ?? "",
  );
  const [errors, setErrors] = useState(/** @type {string[]} */ ([]));
  const [saving, setSaving] = useState(false);

  // An existing overdue deadline can stay as it is; a new one can't be in the past
  const minDate =
    task !== null && task.deadline < todayISO() ? task.deadline : todayISO();

  const saveTask = (e) => {
    e.preventDefault();

    const found = [];
    if (!title.trim()) found.push("Title is required.");
    if (!deadline) found.push("Deadline is required.");
    else if (deadline < minDate) found.push("Deadline cannot be in the past.");
    if (found.length > 0) {
      setErrors(found);
      return;
    }

    const taskString = JSON.stringify({
      title: title.trim(),
      module: module.trim(),
      description: description.trim(),
      deadline,
      priority: taskPriority,
      status: taskStatus,
      estimatedHours: estimatedHours === "" ? 0 : Number(estimatedHours),
    });

    setSaving(true);

    const url = task
      ? `http://localhost:3000/api/tasks/${task._id}`
      : "http://localhost:3000/api/tasks";

    fetch(url, {
      method: task ? "PUT" : "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: token,
      },
      body: taskString,
    })
      .then((response) => {
        // 401 means the token has expired, so log the user out
        if (response.status === 401 && onUnauthorised) {
          onUnauthorised();
          throw new Error("Session expired");
        }
        return response.json();
      })
      .then((incomingData) => {
        if (incomingData.error !== undefined) {
          setSaving(false);
          setErrors(
            incomingData.details !== undefined
              ? Object.values(incomingData.details)
              : [incomingData.error],
          );
          return;
        }
        setErrors([]);
        if (onSaved) onSaved(incomingData);
      })
      .catch((/** @type {unknown} */ err) => {
        console.error(err);
        setSaving(false);
        setErrors(["Can't reach the server. Check that it's running."]);
      });
  };

  let submitLabel = task ? "Save changes" : "Add task";
  if (saving) submitLabel = "Saving…";

  return (
    <form onSubmit={saveTask} noValidate>
      {errors.length > 0 && (
        <Alert variant="danger">
          {errors.map((error) => (
            <div key={error}>{error}</div>
          ))}
        </Alert>
      )}

      <div className="mb-3">
        <label className="form-label" htmlFor="task-title">
          Title
        </label>
        <input
          id="task-title"
          className="form-control"
          type="text"
          maxLength={100}
          value={title}
          onChange={(e) => { setTitle(e.target.value); }}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label" htmlFor="task-module">
          Module
        </label>
        <input
          id="task-module"
          className="form-control"
          type="text"
          maxLength={50}
          placeholder="Leave blank to file it under General"
          value={module}
          onChange={(e) => { setModule(e.target.value); }}
        />
      </div>

      <div className="mb-3">
        <label className="form-label" htmlFor="task-description">
          Description
        </label>
        <textarea
          id="task-description"
          className="form-control"
          rows={4}
          maxLength={1000}
          value={description}
          onChange={(e) => { setDescription(e.target.value); }}
        />
      </div>

      <div className="row g-3 mb-3">
        <div className="col-sm-6">
          <label className="form-label" htmlFor="task-deadline">
            Deadline
          </label>
          <input
            id="task-deadline"
            className="form-control"
            type="date"
            min={minDate}
            value={deadline}
            onChange={(e) => { setDeadline(e.target.value); }}
            required
          />
        </div>
        <div className="col-sm-6">
          <label className="form-label" htmlFor="task-hours">
            Estimated hours
          </label>
          <input
            id="task-hours"
            className="form-control"
            type="number"
            min={0}
            max={1000}
            step={0.5}
            value={estimatedHours}
            onChange={(e) => { setEstimatedHours(e.target.value); }}
          />
        </div>
      </div>

      <div className="row g-3 mb-3">
        <div className="col-sm-6">
          <label className="form-label" htmlFor="task-priority">
            Priority
          </label>
          <select
            id="task-priority"
            className="form-select"
            value={taskPriority}
            onChange={(e) => { setTaskPriority(e.target.value); }}
          >
            {priority.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <div className="col-sm-6">
          <label className="form-label" htmlFor="task-status">
            Status
          </label>
          <select
            id="task-status"
            className="form-select"
            value={taskStatus}
            onChange={(e) => { setTaskStatus(e.target.value); }}
          >
            {status.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {submitLabel}
        </button>
        {onCancel && (
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={onCancel}
            disabled={saving}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default TaskForm;
