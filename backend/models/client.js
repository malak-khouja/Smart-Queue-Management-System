const mongoose = require('mongoose');

// Client Schema
const clientSchema = new mongoose.Schema({
  nom: {
    type: String,
    required: true
  },
  prénom: {
    type: String,
    required: true
  },
  numéro: {
    type: Number,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  }
});

// Client Model
const Client = mongoose.model('Client', clientSchema);

module.exports = Client;
