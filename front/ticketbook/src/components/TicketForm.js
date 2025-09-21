import React, { useState } from "react";
import axios from "axios";
import "../styles/ticket-form.css"; // ← new

const TicketForm = ({ onAdd }) => {
  const [ticket, setTicket] = useState({
    title: "",
    description: "",
    createdBy: "",
    priority: "Low",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/tickets", ticket);
    setTicket({ title: "", description: "", createdBy: "", priority: "Low" });
    onAdd();
  };

  return (
    <form className="ticket-form" onSubmit={handleSubmit}>
      <h2>Create a Ticket</h2>

      <div className="form-row">
        <label>Title</label>
        <input
          className="form-control"
          placeholder="e.g. Login bug"
          value={ticket.title}
          onChange={(e) => setTicket({ ...ticket, title: e.target.value })}
          required
        />
      </div>

      <div className="form-row">
        <label>Description</label>
        <textarea
          className="form-control"
          rows={4}
          placeholder="Describe the problem in detail..."
          value={ticket.description}
          onChange={(e) =>
            setTicket({ ...ticket, description: e.target.value })
          }
          required
        />
      </div>

      <div className="inline-two">
        <div className="form-row">
          <label>Created By</label>
          <input
            className="form-control"
            placeholder="Your name"
            value={ticket.createdBy}
            onChange={(e) =>
              setTicket({ ...ticket, createdBy: e.target.value })
            }
            required
          />
        </div>

        <div className="form-row">
          <label>Priority</label>
          <select
            className="form-control"
            value={ticket.priority}
            onChange={(e) => setTicket({ ...ticket, priority: e.target.value })}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>
      </div>

      <button type="submit" className="btn-submit">
        Submit Ticket
      </button>
    </form>
  );
};

export default TicketForm;
