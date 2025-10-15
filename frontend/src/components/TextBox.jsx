import { useState } from "react";
import "../styles/TextBox.css";
import send from "../assets/send.svg";

const TextBox = () => {
  const [text, setText] = useState("");

  const sendMessage = () => {
    // Check if text is empty
    if (text.length == 0) {
      return;
    }

    console.log(`send ${text}`);

    // SEND MESSAGE LOGIC HERE
  };

  return (
    <div className="text-box">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type your message..."
      />
      <button
        className="send-button"
        onClick={(e) => sendMessage()}
        disabled={text.length == 0}
      >
        <img src={send} alt="send button" />
      </button>
    </div>
  );
};

export default TextBox;
