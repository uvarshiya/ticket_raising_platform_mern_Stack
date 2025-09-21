const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const ticketRoutes = require('./routes/tickets');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json()); // Body parser

mongoose.connect('mongodb://localhost:27017/ticketDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('MongoDB connected');
}).catch(err => console.log(err));

app.use('/api/tickets', ticketRoutes);

app.listen(PORT, () => {
  console.log('Server running at http://localhost:${PORT}');
});
