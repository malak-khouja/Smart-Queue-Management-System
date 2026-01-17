const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const router = express.Router();
const Client = require('../models/client.js');

// Create a new client
router.post('/create', async (req, res) => {
    try {
        const data = req.body;
        const client = new Client(data);
        const savedClient = await client.save();
        res.send(savedClient);
    } catch (error) {
        res.status(500).send(error);
    }
});

// Get all clients
router.get('/getall', async (req, res) => {
    try {
        const clients = await Client.find();
        res.send(clients);
    } catch (error) {
        res.status(500).send(error);
    }
});

// Update a client by ID
router.put('/update/:id', async (req, res) => {
    try {
        const myid = req.params.id;
        const newData = req.body;
        const updatedClient = await Client.findByIdAndUpdate(myid, newData, { new: true });
        res.send(updatedClient);
    } catch (error) {
        res.status(500).send(error);
    }
});

// Delete a client by ID
router.delete('/delete/:id', async (req, res) => {
    try {
        const myid = req.params.id;
        const deletedClient = await Client.findByIdAndDelete(myid);
        res.send(deletedClient);
    } catch (error) {
        res.status(500).send(error);
    }
});

// Register a new client with password encryption
router.post('/register', async (req, res) => {
    try {
        const data = req.body;
        const salt = bcrypt.genSaltSync(10);
        const cryptedPass = await bcrypt.hashSync(data.password, salt);
        const client = new Client({ ...data, password: cryptedPass });
        const savedClient = await client.save();
        res.send(savedClient);
    } catch (error) {
        res.status(500).send(error);
    }
});

// Client login (JWT authentication)
router.post('/login', async (req, res) => {
    try {
        const data = req.body;
        const client = await Client.findOne({ email: data.email });
        if (!client) {
            return res.status(404).send('Email or password is invalid');
        }
        const validPass = bcrypt.compareSync(data.password, client.password);
        if (!validPass) {
            return res.status(401).send('Email or password is invalid');
        }
        const payload = {
            id: client._id,
            email: client.email,
            nom: client.nom,
            prénom: client.prénom,
            numéro: client.numéro
        };
        const token = jwt.sign(payload, 'yourSecretKey', { expiresIn: '1h' });
        res.status(200).send({ token });
    } catch (error) {
        res.status(500).send(error);
    }
});

module.exports = router;
