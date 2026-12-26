import { createContext, useState, useEffect } from "react";
import myApi from "../api/apiHandler";

//  1 : creates the auth Context object
export const AuthContext = createContext();

const AuthProviderWrapper = ({ children }) => {
  // 2 : creats state variables for storing user info and authentication state
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // 3 : functions handling authentication logic
  //function that authenticates user based on token
  const authenticateUser = async () => {
    // no token: nobody is logged in, no need to ask the server
    if (!localStorage.getItem("authToken")) {
      setIsLoading(false);
      return;
    }
    try {
      // verify the token with the server (the token is added by myApi)
      const response = await myApi.get("/auth/verify");
      // if the token is valid,
      const user = response.data;
      // update state variables
      setIsLoggedIn(true);
      setIsLoading(false);
      setUser(user);
    } catch (error) {
      setIsLoggedIn(false);
      setIsLoading(false);
      setUser(null);
    }
  };

  useEffect(() => {
    authenticateUser();
  }, []);

  //function that removes token
  const removeToken = () => {
    localStorage.removeItem("authToken");
  };

  //function that logs out the user
  const logOutUser = () => {
    setIsLoggedIn(false);
    setUser(null);
    removeToken();
  };

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        isLoading,
        user,
        authenticateUser,
        logOutUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProviderWrapper;
