// backend/models/ticket.js
const mongoose = require('mongoose');

// Schéma pour représenter un ticket
const ticketSchema = new mongoose.Schema({
  ticketNumber: { // Numéro unique du ticket dans la file d'attente
    type: Number,
    required: true,
  },
  userId: { // L'ID de l'utilisateur qui a pris ce ticket
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Client', // Assurez-vous que c'est 'Client' et non 'User'
    required: true,
  },
  queueId: { // L'ID de la file d'attente à laquelle ce ticket appartient
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Queue',
    required: true,
  },
  priorityType: {
    type: String,
    enum: ['standard', 'priority'],
    default: 'standard',
    required: true,
  },
  status: { // Ajout du statut du ticket
    type: String,
    enum: ['pending', 'called', 'cancelled', 'completed'],
    default: 'pending',
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
    required: true,
  },
});

const Ticket = mongoose.model('Ticket', ticketSchema);
module.exports = Ticket;