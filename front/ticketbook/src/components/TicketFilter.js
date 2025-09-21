import React from "react";
import "../styles/ticket-filter.css";

const TicketFilter = ({ onFilter }) => {
  const handleChange = (e) => {
    onFilter((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div>
      <select name="priority" onChange={handleChange}>
        <option value="All">All</option>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>
      <input name="search" placeholder="Search" onChange={handleChange} />
    </div>
  );
};

export default TicketFilter;
