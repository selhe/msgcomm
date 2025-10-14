import { useState } from "react";
import profile from "../assets/profile.svg";

const MessageHeader = ()=>{

    return(
    <div className="message-header">
        <button>
            <img src={profile} alt="pfp" className="profile-image" />
            John Doe
        </button>
    </div>
    );
        
};

export default MessageHeader;