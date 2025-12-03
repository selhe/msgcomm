import React from "react";
import { createContext, useEffect, useState } from "react";
import { socket } from "../services/socket";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [userId, setUserId] = useState(2);

  useEffect(() => {
    if (!userId) return;

    socket.emit("login", { user_id: userId });

    return () => {
      socket.emit("logout", { user_id: userId });
    };
  }, [userId]);

  return (
    <UserContext.Provider value={{ userId, setUserId }}>
      {children}
    </UserContext.Provider>
  );
};
