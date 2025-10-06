import MessageArchive from "../components/MessageArchive";
import "../styles/Message.css";
import gmuLogo from "../assets/GMU-logo.png";

const Message = () => {
  return (
    <div className="background">
      <div className="history-container">
        <div className="message-container">
          {/* <div className="message-header">John Jones </div> */}
          <MessageArchive />
          {/* <div className="text-input">Type here </div> */}
        </div>
      </div>
      <img src={gmuLogo} className="gmu-logo" />
    </div>
  );
};

export default Message;
