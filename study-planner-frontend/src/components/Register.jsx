import { useState } from "react";
import { Link } from "react-router";
import Alert from "react-bootstrap/Alert";
import Toast from "react-bootstrap/Toast";

// Follows the Lab 6 SubmitOrder pattern: one piece of state per field,
// a handler that POSTs to the server, and a Toast for the response
const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState([]);
  const [message, setMessage] = useState("");
  const [showMessage, setShowMessage] = useState(false);

  const addUser = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setErrors(["Passwords don't match."]);
      return;
    }

    const newUser = JSON.stringify({ username, password });

    fetch("http://localhost:3000/api/users/register", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: newUser,
    })
      .then((response) => response.json())
      .then((incomingData) => {
        if (incomingData.error !== undefined) {
          // details holds one message per field, e.g. { password: "..." }
          setErrors(
            incomingData.details !== undefined
              ? Object.values(incomingData.details)
              : [incomingData.error],
          );
          return;
        }
        setErrors([]);
        setMessage(`Account created for ${String(incomingData.username)}.`);
        setShowMessage(true);
        setUsername("");
        setPassword("");
        setConfirmPassword("");
      })
      .catch((/** @type {unknown} */ err) => {
        console.error(err);
        setErrors(["Can't reach the server. Check that it's running."]);
      });
  };

  return (
    <div className="login-wrapper card shadow-sm p-4">
      <h1 className="h3 mb-3">Create an account</h1>

      {errors.length > 0 && (
        <Alert variant="danger">
          {errors.map((error) => (
            <div key={error}>{error}</div>
          ))}
        </Alert>
      )}

      <form onSubmit={addUser}>
        <div className="mb-3">
          <label className="form-label" htmlFor="reg-username">
            Username
          </label>
          <input
            id="reg-username"
            className="form-control"
            type="text"
            placeholder="3–30 letters, numbers, dots, dashes or underscores"
            autoComplete="username"
            value={username}
            onChange={(e) => { setUsername(e.target.value); }}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label" htmlFor="reg-password">
            Password
          </label>
          <input
            id="reg-password"
            className="form-control"
            type="password"
            placeholder="At least 8 characters"
            autoComplete="new-password"
            value={password}
            onChange={(e) => { setPassword(e.target.value); }}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label" htmlFor="reg-confirm">
            Confirm password
          </label>
          <input
            id="reg-confirm"
            className="form-control"
            type="password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => { setConfirmPassword(e.target.value); }}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary w-100">
          Create account
        </button>
      </form>

      <p className="mt-3 mb-0 text-center">
        Already have an account? <Link to="/">Log in</Link>
      </p>

      <Toast
        className="mt-3 w-100"
        onClose={() => { setShowMessage(false); }}
        show={showMessage}
        delay={5000}
        autohide
      >
        <Toast.Header>
          <strong className="me-auto">Registered</strong>
        </Toast.Header>
        <Toast.Body>
          {message} <Link to="/">Log in now</Link>
        </Toast.Body>
      </Toast>
    </div>
  );
};

export default Register;
