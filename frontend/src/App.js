import { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";

function App() {
  const [view, setView] = useState(
    localStorage.getItem("token") ? "dashboard" : "login"
  );

  if (view === "login") {
    return <Login onSwitch={() => setView("register")} onLogin={() => setView("dashboard")} />;
  }

  if (view === "register") {
    return <Register onSwitch={() => setView("login")} />;
  }

  return (
    <Dashboard
      onLogout={() => {
        localStorage.removeItem("token");
        setView("login");
      }}
    />
  );
}

export default App;