import { useContext, useEffect, useState } from "react";
import { ThemeContext } from "../components/ThemeContext";
import { ConversationContext } from "../context/ConversationContext";
import { UserContext } from "../context/UserContext";

import ConversationList from "../components/ConversationList";
import SearchBar from "../components/SearchBar";
import hamburgerMenu from "../assets/hamburder-menu.svg";

import "../styles/Inbox.css";

const Inbox = () => {

  const {theme, setTheme} = useContext(ThemeContext);
  const {userId} = useContext(UserContext);
  const {setConversationId} = useContext(ConversationContext);

  const[conversations, setConversations] = useState([]);
  const[filteredConversations, setFilteredConversations] = useState([]);
  const [showHamburgerMenu, setHamburgerMenu] = useState(false);
  const [menuScreen, setMenuScreen] = useState("main");

  useEffect(() => {
    async function load(){
      if (!userId) return;

      try {
        const res = await fetch(
          `http://localhost:5000/api/conversations?user_id=${userId}`
        );
        const data = await res.json();
        setConversations(data);
        setFilteredConversations(data);
      } catch (err) {
        console.error("Failed to load conversations:", err);
      }
    }
    load();
  }, [userId]);

  return (
    <div className="inbox-container">
      <div className="inbox-header">
        <div className="hamburger-buttonr">
          <button
            className="hamburger-button"
            onClick={(e) => {
              e.stopPropagation();
              setHamburgerMenu((prev) => !prev);
              setMenuScreen("main");
            }}
          >
            <img src={hamburgerMenu} alt="hamburger menu" />
          </button>
          {showHamburgerMenu && (
            <div className="hamburger-container">
              <div className="hamburger-header">
                <button
                  className="menu-button"
                  onClick={() => {
                    if (menuScreen === "main") {
                      setHamburgerMenu((prev) => !prev);
                    }
                    setMenuScreen("main");
                  }}
                >
                  {menuScreen === "main" ? "⤬" : "⇱"}
                </button>
              </div>
              {menuScreen === "main" && (
                <div className="hamburger-menu">
                  <button
                    className="menu-button"
                    onClick={() => setMenuScreen("themes")}
                  >
                    Themes
                  </button>
                </div>
              )}
              {menuScreen === "themes" && (
                <div className="hamburger-menu">
                  <button
                    className="menu-button"
                    onClick={() => setTheme("light")}
                    style={{
                      backgroundColor:
                        theme === "light" ? "gray" : "transparent",
                    }}
                  >
                    Light
                  </button>
                  <button
                    className="menu-button"
                    onClick={() => setTheme("dark")}
                    style={{
                      backgroundColor:
                        theme === "dark" ? "gray" : "transparent",
                    }}
                  >
                    Dark
                  </button>
                </div>
              )}
              <div className="hamburger-footer">
                <button className="menu-button">⚙ settings</button>
              </div>
            </div>
          )}
        </div>
        <h1>Inbox</h1>
      </div>
      <SearchBar
        conversations={conversations}
        setFilteredConversations={setFilteredConversations}
      />
      <ConversationList
        conversations={filteredConversations}
        onSelect={(id) => {
          console.log("Selected conversation:", id);
          setConversationId(id);
        }}
      />
    </div>
  );
};

export default Inbox;
