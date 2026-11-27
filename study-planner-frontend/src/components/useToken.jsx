import { useState, useCallback } from "react";

// Lab 7 custom token hook, using localStorage so the user stays logged in
// across tabs. The whole login response ({ token, user }) is stored.
export default function useToken() {
  const getToken = () => {
    const tokenString = localStorage.getItem("token");
    const userToken = JSON.parse(tokenString);
    return userToken?.token;
  };

  const getUser = () => {
    const tokenString = localStorage.getItem("token");
    const userToken = JSON.parse(tokenString);
    return userToken?.user;
  };

  const [token, setToken] = useState(getToken);
  const [user, setUser] = useState(getUser);

  const saveToken = (userToken) => {
    localStorage.setItem("token", JSON.stringify(userToken));
    setToken(userToken.token);
    setUser(userToken.user);
  };

  // useCallback so the function keeps the same identity between renders.
  // useFetchData lists it as a dependency, so a new function each render
  // would make it fetch again and again.
  const clearToken = useCallback(() => {
    localStorage.removeItem("token");
    setToken(undefined);
    setUser(undefined);
  }, []);

  return {
    setToken: saveToken,
    clearToken,
    token,
    user,
  };
}
