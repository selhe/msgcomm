import MessageArchive from "../components/MessageArchive";
import "../styles/Message.css";
import TextBox from "../components/Textbox";
import MessageHeader from "../components/MessageHeader";

const Message = () => {
  return (

    <div className="direct-message-container">
      <MessageHeader/>
      <MessageArchive />
      <TextBox />
    </div>

  );
};

export default Message;
