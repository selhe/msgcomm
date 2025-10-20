import { useState } from "react";
import "../styles/TextBox.css";
import send from "../assets/send.svg";

let sender_id = 0;
let recipient_id = 1;
let conversation_id = 0;
let item_id = 0;

const TextBox = () => {
  const [text, setText] = useState("");
  const [isSending, setIsSending] = useState(false);

  const sendMessage = async () => {
    // Check if text is empty
    if (text.trim().length === 0) return;

    setIsSending(true);
    console.log(`sending: ${text}`);

    // SEND MESSAGE LOGIC HERE
    try {
      const response = await fetch("http://localhost:5000/api/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sender_id: sender_id++,
          recipient_id: recipient_id++,
          conversation_id: conversation_id,
          item_id: item_id++,
          content: text,
          read: false,
          delivered: false,
        }),
      });

      if (!response.ok) throw new Error("Network response was not ok");

      const data = await response.json();
      console.log("Message saved:", data);

      setText("");
    } catch (error) {
      console.error("Error sending message: ", error);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="text-box">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        placeholder="Type your message..."
      />
      <button
        className="send-button"
        onClick={(e) => sendMessage()}
        disabled={text.length === 0 || isSending}
      >
        <img src={send} alt="send button" />
      </button>
    </div>
  );
};

export default TextBox;
