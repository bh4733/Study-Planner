import Login from "./Login";
import ShowTasks from "./ShowTasks";

// Lab 7 approach: if there is no token, show the Login form in place of
// the page. After logging in the user is still on the same route.
export default function Dashboard({ token, user, setToken, clearToken }) {
  if (token === undefined) {
    return <Login setToken={setToken} />;
  }

  // ShowTasks is a separate component so its fetched data is thrown away
  // when the user logs out, and the next user never sees it
  return <ShowTasks token={token} user={user} onUnauthorised={clearToken} />;
}
