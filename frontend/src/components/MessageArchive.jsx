import { useEffect, useRef, useState } from "react";
import "../styles/MessageArchive.css";

const messages = [
  { text: "Hey!", side: "left", time: "10:00 AM" },
  { text: "Hi, how’s it going?", side: "right", time: "10:01 AM" },
  {
    text: "Pretty good, just working on a project.",
    side: "left",
    time: "10:02 AM",
  },
  { text: "Nice, what kind of project?", side: "right", time: "10:03 AM" },
  { text: "A React chat interface.", side: "left", time: "10:05 AM" },
  {
    text: "Cool! I’ve done something similar before.",
    side: "right",
    time: "10:06 AM",
  },
  { text: "Oh nice, did you use CSS flexbox?", side: "left", time: "10:07 AM" },
  {
    text: "Yep, flexbox makes layout way easier.",
    side: "right",
    time: "10:08 AM",
  },
  { text: "I’m still learning the basics.", side: "left", time: "10:10 AM" },
  { text: "You’re doing great so far.", side: "right", time: "10:11 AM" },
  {
    text: "Thanks! I want to add scrolling now.",
    side: "left",
    time: "10:12 AM",
  },
  {
    text: "If your container has `overflow-y: auto`, it will scroll.",
    side: "right",
    time: "10:13 AM",
  },
  {
    text: "Yep, I added that to `.white-box`.",
    side: "left",
    time: "10:15 AM",
  },
  {
    text: "Perfect, then this chats should scroll once it overflows.",
    side: "right",
    time: "10:16 AM",
  },
  { text: "Let’s add more messages to test.", side: "left", time: "10:17 AM" },
  { text: "Sure, keep typing random stuff.", side: "right", time: "10:18 AM" },
  { text: "One more from me.", side: "left", time: "10:20 AM" },
  { text: "Another from me.", side: "right", time: "10:21 AM" },
  { text: "Almost at the bottom.", side: "left", time: "10:22 AM" },
  { text: "And here’s the last one!", side: "right", time: "10:23 AM" },
];

const MessageArchive = () => {
  const bottomRef = useRef(null);
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const [visibleTimeStamps, setVisibleTimeStamps] = useState(
    new Array(messages.length).fill(false)
  );
  const handleToggleTimeStamp = (index) => {
    setVisibleTimeStamps((prev) => {
      const newTimeStamps = [...prev];
      newTimeStamps[index] = !newTimeStamps[index];
      return newTimeStamps;
    });
  };

  return (
    <div className="message-window">
      {messages.map((message, index) => (
        <div key={index} className="message-container">
          {message.side === "left" && <button className="btn"></button>}
          <div
            className={
              message.side === "left"
                ? "message-wrapper-left"
                : "message-wrapper-right"
            }
          >
            <div
              className={
                message.side === "left"
                  ? "message-box-left"
                  : "message-box-right"
              }
              onClick={() => handleToggleTimeStamp(index)}
            >
              {message.text}
            </div>
            {visibleTimeStamps[index] && (
              <div className="time-stamp">{message.time}</div>
            )}
          </div>
        </div>
      ))}
      <div ref={bottomRef} />
    </div>
  );
};

export default MessageArchive;
