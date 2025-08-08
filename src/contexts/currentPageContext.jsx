import React, { createContext, useState, useContext } from "react";

const CurrentPageContext = createContext();

export const CurrentPageProvider = ({ children }) => {
  const [currentPage, setCurrentPage] = useState(window.location.pathname.replace(/^\/|\/$/g, ''));

  return (
    <CurrentPageContext.Provider value={{ currentPage, setCurrentPage }}>
      {children}
    </CurrentPageContext.Provider>
  );
};

export const useCurrentPageContext = () => useContext(CurrentPageContext);
