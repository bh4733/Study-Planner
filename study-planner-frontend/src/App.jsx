import { BrowserRouter, Routes, Route } from "react-router";
import Navigation from "./components/Navigation";
import Dashboard from "./components/Dashboard";
import Register from "./components/Register";
import NoPage from "./components/NoPage";
import NewTask from "./components/NewTask";
import EditTask from "./components/EditTask";
import CalendarPage from "./components/CalendarPage";
import useToken from "./components/useToken";

// App holds the token (Lab 7 useToken) and passes it down as props,
// so the navigation bar and the dashboard always agree on who is logged in
function App() {
  const { token, user, setToken, clearToken } = useToken();

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Navigation user={user} onLogout={clearToken} />}
        >
          <Route
            path="/"
            element={
              <Dashboard
                token={token}
                user={user}
                setToken={setToken}
                clearToken={clearToken}
              />
            }
          />
          <Route
            path="tasks/new"
            element={
              <NewTask
                token={token}
                setToken={setToken}
                clearToken={clearToken}
              />
            }
          />
          <Route
            path="tasks/:id/edit"
            element={
              <EditTask
                token={token}
                setToken={setToken}
                clearToken={clearToken}
              />
            }
          />
          <Route
            path="calendar"
            element={
              <CalendarPage
                token={token}
                setToken={setToken}
                clearToken={clearToken}
              />
            }
          />
          <Route path="register" element={<Register />} />
          <Route path="*" element={<NoPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
