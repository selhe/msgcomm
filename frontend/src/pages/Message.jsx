import MessageArchive from "../components/MessageArchive";
import "../styles/Message.css";
import TextBox from "../components/TextBox";
import MessageHeader from "../components/MessageHeader";
import { useContext } from "react";
import { ConversationContext } from "../context/ConversationContext";

const Message = () => {
  const { conversationId } = useContext(ConversationContext);

  return (
    <div className="direct-message-container">
      <MessageHeader />
      <MessageArchive conversationId={conversationId} />
      <TextBox />
    </div>
  );
};

export default Message;
