// backend/models/queue.js
const mongoose = require('mongoose');

// Schéma pour représenter une file d'attente
const queueSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['open', 'closed'],
    default: 'open',
    required: true,
  },
  currentTicketNumber: { // Pour suivre le dernier numéro de ticket distribué dans cette file
    type: Number,
    default: 0,
    required: true,
  },
  tickets: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Ticket' }], // Référence aux tickets dans cette file
});

const Queue = mongoose.model('Queue', queueSchema);
module.exports = Queue;