import "../styles/MessageArchive.css";
import Message from "../pages/Message";
import { fetchMessages } from "../api";
import { useEffect, useState } from "react";

export default function MessageArchive({ conversationId }) {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    async function load() {
      if (!conversationId) return;
      const data = await fetchMessages(conversationId);
      setMessages(data);
    }
    load();
  }, [conversationId]);

  if (!conversationId)
    return <div className="direct-message-container">Select a conversation</div>;

  return (
    <div className="direct-message-container">
      <div className="message-window">
        {messages.map((msg) => (
          <Message key={msg.id} message={msg} />
        ))}
      </div>
    </div>
  );
}
