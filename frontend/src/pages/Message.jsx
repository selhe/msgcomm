import MessageArchive from "../components/MessageArchive";
import "../styles/Message.css";
import TextBox from "../components/TextBox";

const Message = () => {
  return (
    <div className="direct-message-container">
      <MessageArchive />
      <TextBox />
    </div>
  );
};

export default Message;
