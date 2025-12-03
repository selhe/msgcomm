import "../styles/MessageArchive.css";
import { useEffect, useState, useRef, useContext } from "react";
import { fetchMessages, getMessagesByConversation } from "../services/message";
import { UserContext } from "../context/UserContext";
import { API_URL } from "../services/api";
import { socket } from "../services/socket";

export default function MessageArchive({ conversationId }) {
  const [messages, setMessages] = useState([]);
  const bottomRef = useRef(null);
  const { userId } = useContext(UserContext);

  const [visibleTimeStamps, setVisibleTimeStamps] = useState(
    new Array(messages.length).fill(false)
  );

  useEffect(() => {
    if (!conversationId) return;

    let isMounted = true;

    const handleNewMessage = (msg) => {
      setMessages((prev) => [...prev, msg]);
    };

    socket.emit("join_conversation", { conversation_id: conversationId });
    console.log(`joined conversation id ${conversationId}`);

    socket.on("new_message", handleNewMessage);

    (async () => {
      try {
        const data = await getMessagesByConversation(conversationId);
        if (!isMounted) return;
        setMessages(data);
      } catch (err) {
        console.error("Failed to load messages: ", err);
      }
    })();

    return () => {
      isMounted = false;
      socket.emit("leave_conversation", { conversation_id: conversationId });
      socket.off("new_message", handleNewMessage);
    };
  }, [conversationId, socket]);

  /* AUTO SCROLL */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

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
          {/* {message.sender_id !== userId && <button className="btn"></button>} */}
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
              {message.attachments.map((attachment) => {
                const isImage =
                  attachment.file_url &&
                  /\.(jpg|jpeg|png|gif|webp|bmp|svg)$/i.test(
                    attachment.file_url
                  );

                return isImage ? (
                  <img
                    key={attachment.id}
                    src={`${API_URL.replace("/api", "")}${attachment.file_url}`}
                    alt="File Not Found"
                    className="message-attachment"
                  />
                ) : (
                  <a
                    key={attachment.id}
                    href={`${API_URL.replace("/api", "")}${
                      attachment.file_url
                    }`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="attachment-link"
                  >
                    {" "}
                    <br />
                    {"Download Attachment: " + attachment.file_url}
                  </a>
                );
              })}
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
