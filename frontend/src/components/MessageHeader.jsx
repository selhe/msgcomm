import { useState, useEffect } from "react";
import profile from "../assets/profile.svg";

let conversation_id = 0;

const MessageHeader = () => {
  const [listingName, setListingName] = useState("Unknown Listing");
  const [authorName, setAuthorName] = useState("Unknown User");
  const [profilePic, setProfilePic] = useState(profile);

  const getListingID = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/conversations/${conversation_id}`
      );
      const data = await res.json();
      return data.item_id;
    } catch (err) {
      return null;
    }
  };

  const getListingName = async (item_id) => {
    try {
      //Prolly change the fetch address
      const res = await fetch(`http://localhost:5000/api/listings/${item_id}`);
      const data = await res.json();
      return data;
    } catch (err) {
      return null;
    }
  };

  const getListingAuthor = async (item_id) => {
    try {
      //Prolly change the fetch address
      const res = await fetch(`http://localhost:5000/api/listings/${item_id}`);
      const data = await res.json();
      return data.author_id;
    } catch (err) {
      return null;
    }
  };

  const getAuthorInfo = async (author_id) => {
    try {
      //Prolly change the fetch address
      const res = await fetch(`http://localhost:5000/api/users/${author_id}`);
      const data = await res.json();
      return data;
    } catch (err) {
      return null;
    }
  };

  useEffect(() => {
    const retrieveListingName = async () => {
      const item_id = await getListingID();
      if (item_id === null) return;

      const name = await getListingName(item_id);
      if (name != null) setListingName(name);

      const author = await getListingAuthor(item_id);
      if (author != null) return;

      if (author.name != null) setAuthorName(author.name);
      if (author.profile_pic_url != null) setProfilePic(author.profile_pic_url);
    };

    /* Uncomment when central backend database is connected */
    //retrieveListingName();
  }, []);

  return (
    <div className="message-header">
      <button>
        <img src={profilePic} alt="pfp" className="profile-image" />
        {/* {listingName + "-" + author} */ "John Doe"}
      </button>
    </div>
  );
};

export default MessageHeader;
