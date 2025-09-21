const express = require("express");
const router = express.Router();
const Ticket = require("../models/Ticket");

// Get all tickets
router.get("/", async (req, res) => {
  const tickets = await Ticket.find();
  res.json(tickets);
});

// Create ticket
router.post("/", async (req, res) => {
  const ticket = new Ticket(req.body);
  await ticket.save();
  res.json(ticket);
});

// Update ticket priority (admin only)
router.put('/:id', async (req, res) => {
  const { priority, status } = req.body;

  try {
    const updatedFields = {};
    if (priority) updatedFields.priority = priority;
    if (status) updatedFields.status = status;

    const updatedTicket = await Ticket.findByIdAndUpdate(
      req.params.id,
      { $set: updatedFields },
      { new: true }
    );

    if (!updatedTicket) {
      return res.status(404).json({ error: 'Ticket not found' });
    }

    res.json({ message: 'Ticket updated successfully', ticket: updatedTicket });
  } catch (err) {
    console.error('Error updating ticket:', err);
    res.status(500).json({ error: 'Failed to update ticket' });
  }
});

// Update ticket status
router.patch('/:id/status', async (req, res) => {
  const { status } = req.body;
  const updated = await Ticket.findByIdAndUpdate(req.params.id, { status }, { new: true });
  res.json(updated);
});

// Delete ticket (admin only)
router.delete("/:id", async (req, res) => {
  await Ticket.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;
