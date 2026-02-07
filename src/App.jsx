import { useState } from "react";
import "./App.css";
import ProfileCard from "./ProfileCard.jsx";
import StatusPanel from "./StatusPanel.jsx";

function App() {
  const [user, setUser] = useState({
    name: "John Doe",
    role: "Frontend Developer",
    status: "Offline",
  });

  const toggleStatus = () => {
    setUser((prevUser) => ({
      ...prevUser,
      status: prevUser.status === "Online" ? "Offline" : "Online",
    }));
  };

  return (
    <div className="container">
      <h1>Profile Dashboard</h1>

      <ProfileCard
        name={user.name}
        role={user.role}
        status={user.status}
      />

      <StatusPanel
        status={user.status}
        onToggleStatus={toggleStatus}
      />
    </div>
  );
}

export default App;
