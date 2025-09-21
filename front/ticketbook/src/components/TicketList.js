import React from "react";
import axios from "axios";
import "../styles/ticket-list.css";

const TicketList = ({ tickets = [], role, onUpdate }) => {
  // ✅ Handle priority change
  const handlePriorityChange = async (id, priority) => {
    try {
      await axios.put(`http://localhost:5000/api/tickets/${id}`, { priority });
      onUpdate();
    } catch (error) {
      console.error("Error updating priority:", error);
      alert("Failed to update priority. Please try again.");
    }
  };

  // ✅ Handle status change
  const handleStatusChange = async (id, status) => {
    try {
      await axios.put(`http://localhost:5000/api/tickets/${id}`, { status });
      onUpdate();
    } catch (error) {
      console.error("Error updating status:", error);
      alert("Failed to update status. Please try again.");
    }
  };

  // ✅ Handle delete
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this ticket?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:5000/api/tickets/${id}`);
      onUpdate();
    } catch (error) {
      console.error("Error deleting ticket:", error);
      alert("Failed to delete ticket. Please try again.");
    }
  };

  return (
    <div className="ticket-list">
      {tickets.length === 0 ? (
        <p>No tickets found.</p>
      ) : (
        tickets.map((ticket) => (
          <div
            key={ticket._id}
            className={`ticket-card ${ticket.priority ? ticket.priority.toLowerCase() : "low"}`}
          >
            <p><strong>{ticket.title}</strong></p>
            <p>{ticket.description}</p>
            <p><i>Created by: {ticket.createdBy}</i></p>
            <p>Priority: {ticket.priority}</p>
            <p>Status:</p>

            {role === "admin" ? (
              <>
                <select
                  value={ticket.priority}
                  onChange={(e) => handlePriorityChange(ticket._id, e.target.value)}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>

                <select
                  value={ticket.status}
                  onChange={(e) => handleStatusChange(ticket._id, e.target.value)}
                >
                  <option value="Open">Open</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>

                <button onClick={() => handleDelete(ticket._id)}>Delete</button>
              </>
            ) : (
              <>
                <p><b>{ticket.status}</b></p>
              </>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default TicketList;