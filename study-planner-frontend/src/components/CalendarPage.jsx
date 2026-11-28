import Login from "./Login";
import ShowCalendar from "./ShowCalendar";

// /calendar. Same Lab 7 check as Dashboard: no token means show Login here.
export default function CalendarPage({ token, setToken, clearToken }) {
  if (token === undefined) {
    return <Login setToken={setToken} />;
  }
  return <ShowCalendar token={token} onUnauthorised={clearToken} />;
}
