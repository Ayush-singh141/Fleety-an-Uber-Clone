import React, { createContext, useState } from "react";
export const captainDataContext = createContext();
const CaptainContext = ({ children }) => {
  const [captain, setCaptain] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  return (
    <div>
      <captainDataContext.Provider
        value={{
          captain,
          setCaptain,
          isLoading,
          setIsLoading,
          error,
          setError,
        }}
      >
        {children}
      </captainDataContext.Provider>
    </div>
  );
};

export default CaptainContext;
