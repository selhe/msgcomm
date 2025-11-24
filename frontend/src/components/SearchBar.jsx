import "../styles/SearchBar.css";
import SearchIcon from "../assets/search.svg";

const SearchBar = ({ conversations, setFilteredConversations }) => {
  return (
    <div className="search-bar-container">
      <div className="search-bar">
        <img src={SearchIcon} />
        <input
          placeholder="Search"
          onChange={(e) => {
            setFilteredConversations(() =>
              conversations.filter((value) => {
                return Object.values(value).some(
                  (prop) =>
                    typeof prop == "string" &&
                    prop.toLowerCase().includes(e.target.value.toLowerCase())
                );
              })
            );
          }}
        />
      </div>
    </div>
  );
};

export default SearchBar;
