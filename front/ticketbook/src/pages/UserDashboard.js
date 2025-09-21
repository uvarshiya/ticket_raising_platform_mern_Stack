import React, { useState, useEffect } from "react";
import axios from "axios";
import TicketForm from "../components/TicketForm";
import TicketFilter from "../components/TicketFilter";
import TicketList from "../components/TicketList";
// UserDashboard.jsx
import "../styles/user-dashboard.css";


const UserDashboard = () => {
  const [tickets, setTickets] = useState([]);
  const [filter, setFilter] = useState({ priority: "All", search: "" });

  // Fetch tickets from the server
  const fetchTickets = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/tickets");
      setTickets(res.data);
    } catch (err) {
      console.error("Error fetching tickets:", err);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  // Filter logic
  const filteredTickets = tickets.filter((ticket) => {
    const matchesPriority =
      filter.priority === "All" || ticket.priority === filter.priority;
    const matchesSearch = ticket.title
      .toLowerCase()
      .includes(filter.search.toLowerCase());
    return matchesPriority && matchesSearch;
  });

  return (
    <div className="container">
      <h2>User Dashboard</h2>

      <section>
        <h3>Submit a Ticket</h3>
        <TicketForm onAdd={fetchTickets} />
      </section>

      <section>
        <h3>Filter & Search</h3>
        <TicketFilter onFilter={setFilter} />
      </section>

      <section>
        <h3>Your Tickets</h3>
        <TicketList
          tickets={filteredTickets}
          role="user"
          onUpdate={fetchTickets}
        />
      </section>
    </div>
  );
};

export default UserDashboard;
