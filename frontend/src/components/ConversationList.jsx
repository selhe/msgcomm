import Conversation from "./Conversation";
import profile from "../assets/profile.svg";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

export default function ConversationList({ conversations, onSelect }) {
  console.log("LIST RECEIVED:", conversations);
  const { userId } = useContext(UserContext);

  return (
    <div className="conversation-list">
      {conversations.length === 0 && (
        <p style={{ padding: "1rem", opacity: 0.6 }}>No conversations found.</p>
      )}

      {conversations.map((conv) => (
        <Conversation
          key={conv.id}
          id={conv.id}
          image={profile}
          firstName={conv.buyer_id}
          lastName={conv.seller_id}
          prevMessage={conv.last_message_id ? "Message..." : ""}
          onSelect={() => onSelect(conv.id)}
        />
      ))}
    </div>
  );
}
