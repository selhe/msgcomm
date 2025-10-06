import "./styles/App.css";
import Inbox from "./pages/Inbox";
import Message from "./pages/Message";

function App() {
  return (
    <div className="container">
      <Inbox />
      <Message />
    </div>
  );
}

export default App;
