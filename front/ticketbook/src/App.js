// 1️⃣  ALWAYS keep imports at the very top
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";


// 2️⃣  Declare the component
function App() {
  /* 3️⃣  State & logic go INSIDE the component */
  const [role, setRole] = useState("user"); // or pull from auth

  return (
    <Router>
      {/* Example role switcher for testing */}
      <header style={{ marginBottom: 16 }}>
        <label>
          Role&nbsp;
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </label>
      </header>

      {/* 4️⃣  JSX also stays inside the component’s return */}
      <Routes>
        {role === "admin" ? (
          <Route path="/" element={<AdminDashboard />} />
        ) : (
          <Route path="/" element={<UserDashboard />} />
        )}
      </Routes>
    </Router>
  );
}

// 5️⃣  Default export at the bottom
export default App;
