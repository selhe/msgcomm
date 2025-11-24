import "./styles/App.css";
import Inbox from "./pages/Inbox";
import Message from "./pages/Message";
import { ThemeContext, ThemeProvider } from "./components/ThemeContext";

function App() {
  return (
    <ThemeProvider>
      <div className="container">
        <Inbox />
        <Message />
      </div>
    </ThemeProvider>
  );
}

export default App;
