import { useState, useEffect, useContext } from "react";
import profile from "../assets/profile.svg";
import MasonLogo from "../assets/GMU-logo.png"; // ✅ IMPORTED LOGO
import { getUserDataById } from "../services/user";
import { ConversationContext } from "../context/ConversationContext";
import { getConversationById } from "../services/conversation";
import { UserContext } from "../context/UserContext";
import { getListingById } from "../services/listing";

const MessageHeader = () => {
  const [profilePic, setProfilePic] = useState(profile);
  const [recipient, setRecipient] = useState(null);
  const [listing, setListing] = useState("Unknown Listing");

  const { conversationId } = useContext(ConversationContext);
  const { userId } = useContext(UserContext);

  useEffect(() => {
    async function load() {
      if (conversationId && userId) {
        const conversation = await getConversationById(conversationId);

        if (!conversation) {
          console.error(`Conversation ${conversationId} not found`);
          return;
        }

        const recipientId =
          conversation.seller_id === userId
            ? conversation.buyer_id
            : conversation.seller_id;

        setRecipient(await getUserDataById(recipientId));

        setListing(await getListingById(conversation.item_id));
      }
    }
    load();
  }, [conversationId, userId]);

  return (
    <div
      className="message-header"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <button
        className="profile-button"
        style={{ display: "flex", alignItems: "center" }}
      >
        <img src={profilePic} alt="pfp" className="profile-image" />
        <h2 style={{ color: "#ffc733;" }}>
          Chatting with:
          {recipient
            ? " " + recipient.first_name + " " + recipient.last_name
            : " Unknown User"}
        </h2>
        <br></br>
        <h3 style={{ color: "#ffc733;" }}>
          Item:
          {listing ? " " + listing.title : " Unknown Listing"}
        </h3>
      </button>

      <img
        src={MasonLogo}
        alt="GMU Logo"
        style={{ width: "40px", height: "40px", marginLeft: "1rem" }}
      />
    </div>
  );
};

export default MessageHeader;
