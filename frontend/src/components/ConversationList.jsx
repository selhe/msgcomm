import { useEffect, useState, useContext } from "react";
import Conversation from "./Conversation";
import profile from "../assets/profile.svg";
import { UserContext } from "../context/UserContext";
import { getUserDataById } from "../services/user";
import { getMessagesByConversation } from "../services/message";

export default function ConversationList({ conversations, onSelect }) {
  const { userId } = useContext(UserContext);
  const [displayData, setDisplayData] = useState([]);

  useEffect(() => {
    async function load() {
      const results = [];

      for (const conv of conversations) {
        // ---- Get OTHER user ----
        const otherUserId =
          conv.seller_id === userId ? conv.buyer_id : conv.seller_id;

        let otherUser = null;
        try {
          otherUser = await getUserDataById(otherUserId);
        } catch {
          otherUser = { first_name: "Unknown", last_name: "" };
        }

        let lastMessageContent = "";
        try {
          const messages = await getMessagesByConversation(conv.id);

          if (Array.isArray(messages) && messages.length > 0) {
            lastMessageContent = messages[messages.length - 1].content;
          }
        } catch {
          lastMessageContent = "Message...";
        }

        results.push({
          id: conv.id,
          firstName: otherUser.first_name,
          lastName: otherUser.last_name,
          prevMessage: lastMessageContent,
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