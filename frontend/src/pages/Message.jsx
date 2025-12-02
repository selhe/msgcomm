import MessageArchive from "../components/MessageArchive";
import "../styles/Message.css";
import TextBox from "../components/TextBox";
import MessageHeader from "../components/MessageHeader";

const Message = () => {
  return (
    <div className="direct-message-container">
      <MessageHeader />
      <MessageArchive conversationId={1} />
      <TextBox />
    </div>
  );
};

export default Message;
