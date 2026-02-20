const router = require('express').Router();
const bycrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User.js');

router.post('/register', async (req, res) => {
    try{
        const {email, password} = req.body;
        const passwordHash = await bycrypt.hash(password, 10);

        const user = await User.create({

            email, 
            password: passwordHash
        });
        res.status(201).json(user);
    }catch(err){
        res.status(400).json({message: 'Error usuario no esncontrado: ' + err.message || ""});
    }
});

router.post('/login', async (req, res) => {
    try{
        const {email, password} = req.body;
        const user = await User.findOne({email});
        if(!user) return res.status(404).json({message: 'Usuario no encontrado'});
        const isMatch = await bycrypt.compare(password, user.password);
        if(!isMatch) return res.status(401).json({message: 'Contraseña incorrecta'});
        const token = jwt.sign({id: user._id, email: user.email}, 'jhspe9ur8t89', {expiresIn: '1d'});
        res.status(200).json({token});

    }catch(err){
        res.status(500).json({message: err.message || "No puedo procesar la solicitud"});
    }
});

module.exports = router;