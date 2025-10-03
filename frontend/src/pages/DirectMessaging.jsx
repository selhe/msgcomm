import "../styles/DirectMessaging.css";
import MessageArchive from "../components/MessageArchive";

function DirectMessaging() {
  return (
    <>
      <div className="direct-messaging-window">
        <div className="message-header">John Jones</div>
        <MessageArchive />
        <div className="text-input">Type here</div>
      </div>
    </>
  );
}

export default DirectMessaging;
