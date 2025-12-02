import { useEffect, useState, useContext } from "react";
import Conversation from "./Conversation";
import profile from "../assets/profile.svg";
import { UserContext } from "../context/UserContext";
import { getUserDataById } from "../services/user";

export default function ConversationList({ conversations, onSelect }) {
  const { userId } = useContext(UserContext);
  const [displayData, setDisplayData] = useState([]);

  useEffect(() => {
    async function load() {
      const results = [];

      for (const conv of conversations) {
        const otherUserId =
          conv.seller_id === userId ? conv.buyer_id : conv.seller_id;

        const otherUser = await getUserDataById(otherUserId);

        results.push({
          id: conv.id,
          firstName: otherUser.first_name,
          lastName: otherUser.last_name,
          prevMessage: conv.last_message_id ? "Message…" : "",
        });
      }

      setDisplayData(results);
    }

    load();
  }, [conversations, userId]);

  return (
    <div className="conversation-list">
      {displayData.map((conv) => (
        <Conversation
          key={conv.id}
          id={conv.id}
          image={profile}
          firstName={conv.firstName}
          lastName={conv.lastName}
          prevMessage={conv.prevMessage}
          onSelect={() => onSelect(conv.id)}
        />
      ))}
    </div>
  );
}
