import "../styles/MessageArchive.css";
import { useEffect, useState, useRef, useContext } from "react";
import { fetchMessages, getMessagesByConversation } from "../services/message";
import { UserContext } from "../context/UserContext";

export default function MessageArchive({ conversationId }) {
  const [messages, setMessages] = useState([]);
  const bottomRef = useRef(null);
  const { userId } = useContext(UserContext);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const [visibleTimeStamps, setVisibleTimeStamps] = useState(
    new Array(messages.length).fill(false)
  );

  useEffect(() => {
    async function load() {
      if (!conversationId) return;
      const data = await getMessagesByConversation(conversationId);
      setMessages(data);
      console.log(data);
    }
    load();
  }, [conversationId]);

  const handleToggleTimeStamp = (index) => {
    setVisibleTimeStamps((prev) => {
      const newTimeStamps = [...prev];
      newTimeStamps[index] = !newTimeStamps[index];
      return newTimeStamps;
    });
  };

  const getTimeFromDateTime = (datetime) => {
    const dateObj = new Date(datetime);
    const time = dateObj.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

    return time;
  };

  if (!conversationId)
    return (
      <div className="direct-message-container">Select a conversation</div>
    );

  return (
    <div className="message-window">
      {messages.map((message, index) => (
        <div key={index} className="message-container">
          {message.sender_id !== userId && <button className="btn"></button>}
          <div
            className={
              message.sender_id !== userId
                ? "message-wrapper-left"
                : "message-wrapper-right"
            }
          >
            <div
              className={
                message.sender_id !== userId
                  ? "message-box-left"
                  : "message-box-right"
              }
              onClick={() => handleToggleTimeStamp(index)}
            >
              {message.content}
            </div>
            {visibleTimeStamps[index] && (
              <div className="time-stamp">
                {getTimeFromDateTime(message.created_at)}
              </div>
            )}
          </div>
        </div>
      ))}
      <div ref={bottomRef} />
    </div>
  );
}
