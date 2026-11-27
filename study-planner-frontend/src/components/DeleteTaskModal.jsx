import { useState } from "react";
import Modal from "react-bootstrap/Modal";
import Alert from "react-bootstrap/Alert";

// Asks "are you sure?" before deleting, because a deleted task can't be
// brought back. Sends the DELETE request itself, like SubmitOrder in Lab 6.
/**
 * @param {object} props
 * @param {string} props.token
 * @param {{ _id: string, title: string } | null} props.task  null hides the modal
 * @param {() => void} props.onClose
 * @param {(title: string) => void} props.onDeleted
 * @param {() => void} props.onUnauthorised
 */
const DeleteTaskModal = ({ token, task, onClose, onDeleted, onUnauthorised }) => {
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  const handleClose = () => {
    setError("");
    onClose();
  };

  const deleteTask = () => {
    if (task === null) return;
    setDeleting(true);
    setError("");

    fetch(`http://localhost:3000/api/tasks/${encodeURIComponent(task._id)}`, {
      method: "DELETE",
      headers: {
        Authorization: token,
      },
    })
      .then((response) => {
        if (response.status === 401) {
          onUnauthorised();
          throw new Error("Session expired");
        }
        return response.json();
      })
      .then((incomingData) => {
        setDeleting(false);
        // 404 means it was already deleted (e.g. in another tab), which is
        // still the result the user wanted
        if (incomingData.error !== undefined && incomingData.error !== "Task not found") {
          setError(String(incomingData.error));
          return;
        }
        onDeleted(task.title);
      })
      .catch((/** @type {unknown} */ err) => {
        console.error(err);
        setDeleting(false);
        setError("Can't reach the server. Check that it's running.");
      });
  };

  return (
    <Modal show={task !== null} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Delete task?</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {error !== "" && <Alert variant="danger">{error}</Alert>}
        <p className="mb-0">
          <strong>{task?.title}</strong> will be deleted. This can&apos;t be undone.
        </p>
      </Modal.Body>
      <Modal.Footer>
        <button
          type="button"
          className="btn btn-outline-secondary"
          onClick={handleClose}
          disabled={deleting}
        >
          Cancel
        </button>
        <button
          type="button"
          className="btn btn-danger"
          onClick={deleteTask}
          disabled={deleting}
        >
          {deleting ? "Deleting…" : "Delete"}
        </button>
      </Modal.Footer>
    </Modal>
  );
};

export default DeleteTaskModal;
