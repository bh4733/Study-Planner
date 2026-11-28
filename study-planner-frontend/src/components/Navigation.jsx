import { Link, Outlet } from "react-router";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";

// Lab 4: the navigation route wraps every page, and <Outlet /> is where
// the current page is shown. react-bootstrap's Navbar gives a working
// collapse button on small screens without loading Bootstrap's own JS.
const Navigation = ({ user, onLogout }) => {
  return (
    <>
      <Navbar expand="md" bg="light" className="mb-4 border-bottom">
        <Container>
          <Navbar.Brand as={Link} to="/">
            Study Planner
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="main-nav" />
          <Navbar.Collapse id="main-nav">
            <Nav className="me-auto">
              <Nav.Link as={Link} to="/">
                Home
              </Nav.Link>
              {user !== undefined && (
                <Nav.Link as={Link} to="/calendar">
                  Calendar
                </Nav.Link>
              )}
              {user !== undefined && (
                <Nav.Link as={Link} to="/tasks/new">
                  Add task
                </Nav.Link>
              )}
              {user === undefined && (
                <Nav.Link as={Link} to="/register">
                  Register
                </Nav.Link>
              )}
            </Nav>
            {user !== undefined && (
              <div className="d-flex align-items-center gap-3">
                <span className="text-muted">
                  Signed in as <strong>{user.username}</strong>
                </span>
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() => onLogout()}
                >
                  Log out
                </button>
              </div>
            )}
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <Container as="main">
        <Outlet />
      </Container>
    </>
  );
};

export default Navigation;
