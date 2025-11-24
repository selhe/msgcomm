import "../styles/Conversation.css";
import continueArrow from "../assets/continue.svg";

const Conversation = ({ image, lastName, firstName, prevMessage }) => {
  
  const handleClick = () => {
    //console.log(`test: clicked ${firstName} ${lastName}`);
    onSelect(id);
  };
  
  return (
    <div className="conversation-container"
        onClick={handleClick}
    >
      <div className="left-container">
        <div className="conversation-image">
          <img src={image} alt="profile" className="profile-image" />
        </div>
        <div className="conversation-text">
          <h3>
            {lastName}
            {", "}
            {firstName}
          </h3>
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
