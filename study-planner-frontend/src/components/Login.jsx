import { useState } from "react";
import { Link } from "react-router";
import Alert from "react-bootstrap/Alert";

// Lab 7: the request to the server lives in its own async function
async function loginUser(credentials) {
  return fetch("http://localhost:3000/api/users/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credentials),
  }).then((data) => data.json());
}

export default function Login({ setToken }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await loginUser({
        username,
        password,
      });
      // The server sends { token, user } on success, or { error } on failure
      if (typeof data.token === "string") {
        setToken(data);
      } else {
        setMessage(data.error);
      }
    } catch (err) {
      console.error(err);
      setMessage("Can't reach the server. Check that it's running.");
    }
  };

  return (
    <div className="login-wrapper card shadow-sm p-4">
      <h1 className="h3 mb-3">Please Log In</h1>

      {message && <Alert variant="danger">{message}</Alert>}

      <form
        onSubmit={(e) => {
          void handleSubmit(e);
        }}
      >
        <div className="mb-3">
          <label className="form-label" htmlFor="username">
            Username
          </label>
          <input
            id="username"
            className="form-control"
            type="text"
            autoComplete="username"
            value={username}
            onChange={(e) => { setUsername(e.target.value); }}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            className="form-control"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => { setPassword(e.target.value); }}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary w-100">
          Log in
        </button>
      </form>

      <p className="mt-3 mb-0 text-center">
        Don&apos;t have an account? <Link to="/register">Register</Link>
      </p>
    </div>
  );
}
