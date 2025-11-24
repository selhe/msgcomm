import { useContext, useState } from "react";
import { ThemeContext } from "../components/ThemeContext";

import Conversation from "../components/Conversation";
import profile from "../assets/profile.svg";
import hamburgerMenu from "../assets/hamburder-menu.svg";
import SearchBar from "../components/SearchBar";
import "../styles/Inbox.css";

const Inbox = () => {
  const testConversations = [
    {
      firstName: "John",
      lastName: "Doe",
      prevMessage:
        "Hi there, I'm interested in buying a pair of shoes from you",
    },
    {
      firstName: "Jane",
      lastName: "Doe",
      prevMessage: "Why aren't you responding...",
    },
    {
      firstName: "Bob",
      lastName: "Jones",
      prevMessage: "Wait, do you think you can do $50 instead of $70?",
    },
    {
      firstName: "John2",
      lastName: "Doe",
      prevMessage: "I'm confused, so you can't sell me those shoes?",
    },
    {
      firstName: "Jane",
      lastName: "Doe",
      prevMessage: "Why aren't you responding...",
    },
    {
      firstName: "Bob",
      lastName: "Jones",
      prevMessage: "Wait, do you think you can do $50 instead of $70?",
    },
    {
      firstName: "John2",
      lastName: "Doe",
      prevMessage: "I'm confused, so you can't sell me those shoes?",
    },
    {
      firstName: "Jane",
      lastName: "Doe",
      prevMessage: "Why aren't you responding...",
    },
    {
      firstName: "Bob",
      lastName: "Jones",
      prevMessage: "Wait, do you think you can do $50 instead of $70?",
    },
    {
      firstName: "John2",
      lastName: "Doe",
      prevMessage: "I'm confused, so you can't sell me those shoes?",
    },
  ];

  const [conversations, setConversations] = useState(testConversations);
  const [filteredConversations, setFilteredConversations] =
    useState(conversations);
  const [showHamburgerMenu, setHamburgerMenu] = useState(false);
  const [menuScreen, setMenuScreen] = useState("main");
  const { theme, setTheme } = useContext(ThemeContext);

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
      <div className="inbox-list">
        {filteredConversations.map((person, index) => (
          <Conversation
            key={person.firstName + person.lastName + index}
            image={profile}
            firstName={person.firstName}
            lastName={person.lastName}
            prevMessage={person.prevMessage}
          />
        ))}
      </div>
    </div>
  );
};

export default Inbox;
