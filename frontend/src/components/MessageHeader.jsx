import { useState, useEffect, useContext } from "react";
import profile from "../assets/profile.svg";
import { getUserDataById } from "../services/user";
import { ConversationContext } from "../context/ConversationContext";
import { getConversationById } from "../services/conversation";
import { UserContext } from "../context/UserContext";

const MessageHeader = () => {
  //   const [listingName, setListingName] = useState("Unknown Listing");
  //   const [authorName, setAuthorName] = useState("Unknown User");
  const [profilePic, setProfilePic] = useState(profile);
  const [recipient, setRecipient] = useState(null);

  const { conversationId } = useContext(ConversationContext);
  const { userId } = useContext(UserContext);

  useEffect(() => {
    async function load() {
      if (conversationId && userId) {
        const conversation = await getConversationById(conversationId);

        if (!conversation) throw `conversation ${conversationId} not found`;

        const recipientId =
          conversation.seller_id === userId
            ? conversation.buyer_id
            : conversation.seller_id;

        setRecipient(await getUserDataById(recipientId));
      }
    }
    load();
  }, [conversationId]);

  //   const getListingID = async () => {
  //     try {
  //       const res = await fetch(
  //         `http://localhost:5000/api/conversations/${conversation_id}`
  //       );
  //       const data = await res.json();
  //       return data.item_id;
  //     } catch (err) {
  //       return null;
  //     }
  //   };

  //   const getListing = async (item_id) => {
  //     try {
  //       //Prolly change the fetch address
  //       const res = await fetch(`http://localhost:5000/api/listings/${item_id}`);
  //       const data = await res.json();
  //       return data;
  //     } catch (err) {
  //       return null;
  //     }
  //   };

  //   const getAuthorInfo = async (author_id) => {
  //     try {
  //       //Prolly change the fetch address
  //       const res = await getUserDataById(author_id);
  //       const data = await res.json();
  //       return data;
  //     } catch (err) {
  //       return null;
  //     }
  //   };

  //   useEffect(() => {
  //     const retrieveListingName = async () => {
  //       try {
  //         const item_id = await getListingID();
  //         if (item_id === null) return;

  //         const listing = await getListing(item_id);
  //         if (listing === null) return;

  //         if (listing.title != null) setListingName(listing.title);

  //         const author = await getAuthorInfo(listing.author_id);
  //         if (author === null) return;

  //         if (author.name != null) setAuthorName(author.name);
  //         if (author.profile_pic_url != null)
  //           setProfilePic(author.profile_pic_url);
  //       } catch (err) {
  //         console.error("Error retrieving item information: ", err);
  //       }
  //     };

  /* Uncomment when central backend database is connected */
  //retrieveListingName();
  //   }, []);

  return (
    <div className="message-header">
      <button>
        <img src={profilePic} alt="pfp" className="profile-image" />
        {/* {listingName + "-" + author} */}
        {recipient ? recipient.first_name + " " + recipient.last_name : ""}
      </button>
    </div>
  );
};

export default MessageHeader;
