const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// Placeholder for future database integration
const tours = [
  { id: 'dd-36', title: '36 Divya Desams Tour', duration: '7 Days' },
  { id: 'dd-24', title: '24 Divya Desams Tour', duration: '6 Days' },
  { id: 'dd-12', title: '12 Divya Desams Tour', duration: '3 Days' },
  { id: 'navagraha-tour', title: 'Navagraha Pilgrimage', duration: '3 Days' },
  { id: 'shivalayam-tour', title: '15 Important Shivalayams', duration: '3 Days' }
];

app.get('/api/tours', (req, res) => {
  res.json(tours);
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Temple Tourism API is running' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
