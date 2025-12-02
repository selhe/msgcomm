import "../styles/Conversation.css";
import continueArrow from "../assets/continue.svg";

const Conversation = ({ id, image, lastName, firstName, prevMessage, onSelect }) => {

  const handleClick = () => {
    if (onSelect) {
      onSelect(id);
    } else {
      console.error("onSelect was not passed to <Conversation />");
    }
  };

  return (
    <div className="conversation-container" onClick={handleClick}>
      <div className="left-container">
        <div className="conversation-image">
          <img src={image} alt="profile" className="profile-image" />
        </div>
        <div className="conversation-text">
          <h3>{lastName}, {firstName}</h3>
          <p>{prevMessage}</p>
        </div>
      </div>

      <div className="right-container">
        <div className="conversation-button">
          <img src={continueArrow} alt="continue button" />
        </div>
      </div>
    </div>
  );
};

export default Conversation;
