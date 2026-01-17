const express = require('express');
const router = express.Router();
const Personnel = require('../models/personnel.js');

router.post('/create', async (req,res) => {
    try {
        data = req.body;
        const personnel = new Personnel(data);
        savedPersonnel = await personnel.save();
        res.send(savedPersonnel); 
    } catch (error) {
        res.send(error);
    }
})

router.get('/getall', async (req,res) => {
    try {
        const personnels = await Personnel.find();
        res.send(personnels);
    } catch (error) {
        res.send(error);
    }
});

router.put('/update/:id', async (req,res) => {
    try {
        myid = req.params.id;
        newData = req.body;
        updatedPersonnel = await personnel.findByIdAndUpdate({_id: myid} , newData);
        res.send(updatedPersonnel);
    } catch (error) {
        res.send(error);
    }
});

router.delete('/delete/:id', async (req,res) => {
    try {
        myid = req.params.id;
        deletedPersonnel = await Personnel.findByIdAndDelete({_id: myid});
        res.send(deletedPersonnel);
    } catch (error) {
        res.send(error);
    }
});

router.post('/register', async (req,res) => {
    try {
        data = req.body;
        const personnel= new Personnel(data);
        salt = bcrypt.genSaltSync(10);
        cryptedPass = await bcrypt.hashSync(data.password, salt);
        personnel.password = cryptedPass;
        savedPersonnel= await personnel.save();
        res.status(200).send(savedPersonnel); 
    } catch (error) {
        res.send(error);
    }
});

router.post('/login', async (req,res) => {
    try {
        data = req.body;
        const personnel = await Personnel.findOne({email: data.email});
        if (!personnel) {
            return res.status(404).send('email ou mot de passe invalide');
        }else {
            validPass = bcrypt.compareSync(data.password, personnel.password);
            if (!validPass) {
                return res.status(401).send('email ou mot de passe invalide');
            }else {
                payload = {
                    id: personnel._id,
                    email: personnel.email,
                    nom: personnel.nom,
                    prénom: personnel.prénom,
                    numéro: personnel.numéro
                }
                token = jwt.sign(payload, '664');
                res.status(200).send({token: token});
            }
        }
    } catch (error) {
        res.send(error);
    }
});

module.exports = router;