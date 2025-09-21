const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
title: String,
description: String,
createdBy: String,
priority: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Low' },
status: {
type: String,
enum: ['Open', 'In Progress', 'Resolved'],
default: 'Open',
}
});

module.exports = mongoose.model('Ticket', ticketSchema);