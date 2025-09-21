import React, { useEffect, useState } from "react";
import TicketForm from "../components/TicketForm";
import TicketFilter from "../components/TicketFilter";
import TicketList from "../components/TicketList";
import axios from "axios";
// AdminDashboard.jsx
import "../styles/admin-dashboard.css";

const AdminDashboard = () => {
  const [tickets, setTickets] = useState([]);
  const [filter, setFilter] = useState({ priority: "All", search: "" });

  const fetchTickets = async () => {
    const res = await axios.get("http://localhost:5000/api/tickets");
    setTickets(res.data);
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const filtered = tickets.filter((t) => {
    return (
      (filter.priority === "All" || t.priority === filter.priority) &&
      t.title.toLowerCase().includes(filter.search.toLowerCase())
    );
  });

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <TicketForm onAdd={fetchTickets} />
      <TicketFilter onFilter={setFilter} />
      <TicketList tickets={filtered} role="admin" onUpdate={fetchTickets} />
    </div>
  );
};

export default AdminDashboard;
