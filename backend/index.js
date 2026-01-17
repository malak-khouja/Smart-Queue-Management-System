// backend/app.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const queueRoutes = require('./routes/queue'); // Importez le routeur queue.js
const ticketRoutes = require('./routes/ticket');
const clientRoutes = require('./routes/client');
const personnelRoutes = require('./routes/personnel');

const app = express();

// Configuration de la connexion à la base de données MongoDB
mongoose.connect('mongodb://localhost:27017/filedattenteBD')
  .then(() => {
    console.log('Base de données connectée');
  })
  .catch((err) => {
    console.error('Erreur de connexion à la base de données :', err);
  });

app.use(cors());
app.use(express.json());

// Monter les routeurs
app.use('/api/queues', queueRoutes); // Utilisez /api/queues pour les routes de file d'attente
app.use('/ticket', ticketRoutes); // Utilisez /ticket pour les routes de ticket
app.use('/client', clientRoutes);
app.use('/personnel', personnelRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Serveur en cours d'exécution sur le port ${PORT}`);
});