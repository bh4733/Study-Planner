import { useEffect, useState, useCallback } from "react";

// Lab 5 custom hook, with the token sent in the Authorization header (Lab 7)
const useFetchData = (token, onUnauthorised) => {
  const [status, setStatus] = useState("idle");
  const [tasks, setTasks] = useState([]);

  const fetchData = useCallback(() => {
    const url = "http://localhost:3000/api/tasks";
    const settings = {
      method: "GET",
      headers: {
        Authorization: token,
      },
    };

    fetch(url, settings)
      .then((response) => {
        // 401 means the token has expired or is invalid, so log out
        if (response.status === 401) {
          onUnauthorised();
          throw new Error("Session expired");
        }
        return response.json();
      })
      .then((incomingData) => {
        setTasks(incomingData);
        setStatus("fetched");
      })
      .catch((/** @type {unknown} */ err) => {
        console.error(err);
        setStatus("error");
      });
  }, [token, onUnauthorised]);

  useEffect(() => {
    // The "you might not need an effect" rules can't see that fetchData only
    // sets state later, inside fetch's .then(), so they mistake this for
    // setting state directly in the effect. Fetching data after the component
    // has rendered is exactly what useEffect is for (Labs 5 and 7).
    // eslint-disable-next-line react-you-might-not-need-an-effect/no-derived-state, react-you-might-not-need-an-effect/no-initialize-state
    fetchData();
  }, [fetchData]);

  // Swap one updated task into the list without fetching everything again.
  // map() builds a new array (Lab 1), so React sees the change and re-renders.
  const replaceTask = useCallback((updated) => {
    setTasks((current) =>
      current.map((task) => (task._id === updated._id ? updated : task)),
    );
  }, []);

  return { status, tasks, fetchData, replaceTask };
};

export default useFetchData;
