import "./styles/App.css";
import Inbox from "./pages/Inbox";
import Message from "./pages/Message";
import { ThemeContext, ThemeProvider } from "./components/ThemeContext";
import { UserProvider } from "./context/UserContext";
import { ConversationProvider } from "./context/ConversationContext";

function App() {
  return (
    <ConversationProvider>
      <UserProvider>
        <ThemeProvider>
          <div className="container">
            <Inbox />
            <Message />
          </div>
        </ThemeProvider>
      </UserProvider>
    </ConversationProvider>
  );
}

export default App;
