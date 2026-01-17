const express = require('express');
const router = express.Router();
const Ticket = require('../models/ticket.js');

router.post('/create', async (req,res) => {
    try {
        data = req.body;
        const ticket = new Ticket(data);
        savedTicket = await ticket.save();
        res.send(savedTicket); 
        console.log('Incoming ticket data:', req.body);
    } catch (error) {
        res.status(201).send(error);
    }
})

router.get('/getall', async (req,res) => {
    try {
        const tickets = await Ticket.find();
        res.send(tickets);
    } catch (error) {
        res.send(error);
    }
});

router.put('/update/:id', async (req,res) => {
    try {
        myid = req.params.id;
        newData = req.body;
        updatedTicket = await Ticket.findByIdAndUpdate({_id: myid} , newData);
        res.send(updatedTicket);
    } catch (error) {
        res.send(error);
    }
});

router.delete('/delete/:id', async (req,res) => {
    try {
        myid = req.params.id;
        deletedTicket = await Ticket.findByIdAndDelete({_id: myid});
        res.send(deletedTicket);
    } catch (error) {
        res.send(error);
    }
});

module.exports = router;