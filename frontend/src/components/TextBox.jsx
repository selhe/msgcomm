import { useState, useEffect, useRef, useContext } from "react";
import "../styles/TextBox.css";
import send from "../assets/send.svg";
import upload_button from "../assets/upload-button.svg";
import upload_files from "../assets/upload-files.svg";
import { sendMessageByConversationAndUserId } from "../services/message";
import { UserContext } from "../context/UserContext";
import { sendAttachmentByMessageId } from "../services/attachment";
import { socket } from "../services/socket";
import { ConversationContext } from "../context/ConversationContext";

const TextBox = () => {
  const [text, setText] = useState("");
  const [files, setFiles] = useState([]);
  const [isSending, setIsSending] = useState(false);
  const [showMediaMenu, setMediaMenu] = useState(false);
  const { userId } = useContext(UserContext);
  const { conversationId } = useContext(ConversationContext);

  const uploadMenuRef = useRef(null);

  const sendMessage = async () => {
    const trimmed = text.trim();
    const hasText = trimmed.length > 0;
    const hasFiles = files.length > 0;

    if (!hasText && !hasFiles) {
      console.log("cannot send empty message");
      return;
    }

    setIsSending(true);
    console.log(`sending: ${trimmed}`);

    try {
      console.log(
        `conversation_id: ${conversationId}\nsender_id: ${userId}\ncontent: ${trimmed}`
      );

      socket.emit(
        "send_message",
        {
          conversation_id: conversationId,
          sender_id: userId,
          content: trimmed || "",
        },
        async (data) => {
          try {
            if (hasFiles && data?.id) {
              const messageId = data.id;
              console.log("Message saved:", trimmed);
              await sendAttachmentByMessageId(files, messageId);
            }
          } catch (err) {
            console.error("Error sending attachments:", err);
          } finally {
            setText("");
            setFiles([]);
            setIsSending(false);
          }
        }
      );
    } catch (error) {
      console.error("Error sending message: ", error);
      setIsSending(false);
    }
  };

  const handleMediaUpload = (e) => {
    const tmpFiles = Array.from(e.target.files);
    setFiles((prev) => [...prev, ...tmpFiles]);
    e.target.value = null;
  };

  /* UNINTENDED BEHAVIOR */
  /*useEffect(() => {
    const handleClickOutsideMenu = (event) => {
      if (
        uploadMenuRef.current &&
        !uploadMenuRef.current.contains(event.target)
      )
        setMediaMenu(false);
    };

    if (showMediaMenu) window.addEventListener("click", handleClickOutsideMenu);

    return () => window.removeEventListener("click", handleClickOutsideMenu);
  }, [showMediaMenu]);*/

  return (
    <div className="text-box">
      <div className="media-upload-container">
        <button
          className="media-upload-button"
          onClick={(e) => {
            e.stopPropagation();
            setMediaMenu((prev) => !prev);
          }}
        >
          <img src={upload_button} alt="upload menu button" />
        </button>
        {showMediaMenu && (
          <div className="upload-menu" ref={uploadMenuRef}>
            <label>
              <input type="file" multiple onChange={handleMediaUpload} hidden />
              <img src={upload_files} alt="upload button" />
            </label>
            {files.length > 0 && (
              <div className="files-menu">
                {files.map((file, i) => (
                  <label
                    key={i}
                    onClick={() => {
                      setFiles((prev) =>
                        prev.filter((_, index) => index !== i)
                      );
                      setMediaMenu(true);
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.textContent = "Remove File";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.textContent =
                        file.name.length > 50
                          ? file.name.slice(0, 50) + "…"
                          : file.name;
                    }}
                  >
                    {file.name.length > 50
                      ? file.name.slice(0, 50) + "…"
                      : file.name}
                  </label>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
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
        disabled={(text.length === 0 && files.length === 0) || isSending}
      >
        <img src={send} alt="send button" />
      </button>
    </div>
  );
};

export default TextBox;
