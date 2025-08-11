import "./App.css";
import Header from "./Components/Header";
import Sidebar from "./Components/Sidebar";
import MainScreen from "./Components/main_screen";
import { BrowserRouter as Router } from "react-router-dom";

function App() {
  return (
    <Router>
      <div className="App">
        <Header />

        <div className="main" style={{ display: "flex" }}>
          <Sidebar />
          <MainScreen />
        </div>
      </div>
    </Router>
  );
}

export default App;
