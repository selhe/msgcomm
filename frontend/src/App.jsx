import "./styles/App.css";
import Inbox from "./pages/Inbox";
import Message from "./pages/Message";
import { ThemeContext, ThemeProvider } from "./components/ThemeContext";
import { UserProvider } from "./context/UserContext";

function App() {
  return (
    <UserProvider>
      <ThemeProvider>
        <div className="container">
          <Inbox />
          <Message />
        </div>
      </ThemeProvider>
    </UserProvider>
  );
}

export default App;
