// backend/routes/queue.js
const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Queue = require('../models/queue');
const Ticket = require('../models/ticket');
const authMiddleware = require('../middleware/auth');

// Helper function pour générer le prochain numéro de ticket
const getNextTicketNumber = async (queueId) => {
    const queue = await Queue.findById(queueId);
    if (!queue) {
        throw new Error('Queue not found');
    }
    queue.currentTicketNumber += 1;
    await queue.save();
    return queue.currentTicketNumber;
};

// Récupérer toutes les files d'attente
router.get('/getall', async (req, res) => {
    try {
        const queues = await Queue.find().populate('tickets'); // Peupler les tickets pour les afficher
        res.status(200).json({ success: true, data: queues });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Failed to fetch queues', error: error.message });
    }
});

// Récupérer une file d'attente par ID
router.get('/:queueId', async (req, res) => {
    try {
        const queue = await Queue.findById(req.params.queueId).populate('tickets');
        if (!queue) {
            return res.status(404).json({ success: false, message: 'Queue not found' });
        }
        res.status(200).json({ success: true, data: queue });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Failed to fetch queue', error: error.message });
    }
});

// Créer une nouvelle file d'attente (protégé)
router.post('/create', /* authMiddleware, */ [ //  à créer
    body('name').notEmpty().withMessage('Name is required'),
    body('description').notEmpty().withMessage('Description is required'),
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
    }
    try {
        const queue = new Queue(req.body);
        const savedQueue = await queue.save();
        res.status(201).json({ success: true, data: savedQueue });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Failed to create queue', error: error.message });
    }
});

// Prendre un ticket pour une file d'attente
router.post('/:queueId/tickets', /* authMiddleware, */ [ //  à créer
    body('userId').notEmpty().withMessage('User ID is required'),
    body('priorityType').optional().isIn(['standard', 'priority']),
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
    }
    try {
        const { userId, priorityType } = req.body;
        const queueId = req.params.queueId;

        const queue = await Queue.findById(queueId);
        if (!queue) {
            return res.status(404).json({ success: false, message: 'Queue not found' });
        }

        const ticketNumber = await getNextTicketNumber(queueId); // Obtient le prochain numéro
        const ticket = new Ticket({
            ticketNumber,
            userId,
            queueId,
            priorityType,
        });
        const savedTicket = await ticket.save();

        queue.tickets.push(savedTicket._id); // Ajoute le ticket à la file d'attente
        await queue.save();

        res.status(201).json({ success: true, data: savedTicket });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Failed to take ticket', error: error.message });
    }
});

// Récupérer la position d'un ticket dans une file d'attente
router.get('/tickets/:ticketId/position', async (req, res) => {
    try {
        const { ticketId } = req.params;

        const ticket = await Ticket.findById(ticketId).populate('queueId'); // Peupler pour accéder à queue
        if (!ticket) {
            return res.status(404).json({ success: false, message: 'Ticket not found' });
        }

        const queue = await Queue.findById(ticket.queueId);

        if (!queue)
          return res.status(404).json({success: false, message: "Queue Not Found"})
        // Trouver les tickets dans la même file d'attente qui ont été créés avant ce ticket et sont toujours en attente
        const position = await Ticket.countDocuments({
            queueId: ticket.queueId,
            createdAt: { $lt: ticket.createdAt },
            status: { $in: ['pending', 'called'] }, // Compte seulement les tickets en attente ou appelés
        });

        // Calculer le temps d'attente estimé (simple exemple)
        const estimatedTime = position * 5; // Supposons 5 minutes par personne devant

        res.status(200).json({ success: true, data: { position, estimatedTime } });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Failed to get ticket position', error: error.message });
    }
});
// Annuler un ticket
router.delete('/tickets/:ticketId', async (req, res) => {
  try {
      const { ticketId } = req.params;

      const ticket = await Ticket.findById(ticketId);
      if (!ticket) {
          return res.status(404).json({ success: false, message: 'Ticket not found' });
      }

      // Mettre à jour le statut du ticket à "cancelled"
      ticket.status = 'cancelled';
      await ticket.save();

      // Retirer le ticket de la file d'attente
      const queue = await Queue.findById(ticket.queueId);
      if (queue) {
          queue.tickets = queue.tickets.filter(id => id.toString() !== ticketId);
          await queue.save();
      }

      res.status(200).json({ success: true, message: 'Ticket cancelled successfully' });
  } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to cancel ticket', error: error.message });
  }
});

module.exports = router;