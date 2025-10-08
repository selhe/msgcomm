import MessageArchive from "../components/MessageArchive";
import "../styles/Message.css";
import gmuLogo from "../assets/GMU-logo.png";
import TextBox from "../components/Textbox";

const Message = () => {
  return (
    <div className="background">
      <div className="history-container">
        <div className="direct-message-container">
          {/* <div className="message-header">John Jones </div> */}
          <MessageArchive />
          <TextBox />
        </div>
      </div>
      <img src={gmuLogo} className="gmu-logo" />
    </div>
  );
};

export default Message;
