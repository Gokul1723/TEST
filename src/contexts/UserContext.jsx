import React, { createContext, useState, useContext } from "react";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userAuthenticated, setUserAuthenticated] = useState(false);

  return (
    <UserContext.Provider value={{ user, setUser, userAuthenticated, setUserAuthenticated }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
