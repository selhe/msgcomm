import React from "react";
import { createContext, useEffect, useState } from "react";

export const ConversationContext = createContext();

export const ConversationProvider = ({ children }) => {
  const [conversationId, setConversationId] = useState(null);

  useEffect(() => {
    setConversationId(1);
  }, []);

  return (
    <ConversationContext.Provider value={{ conversationId, setConversationId }}>
      {children}
    </ConversationContext.Provider>
  );
};
