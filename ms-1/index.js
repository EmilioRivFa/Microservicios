const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const rutasUsuarios = require('./routes/auth.route.js');

const app = express();

app.use(express.json());
app.use(cors());
app.use('/api/users', rutasUsuarios);


app.get('/', (req, res) => res.json({message: 'Hola mundo'}));
mongoose.connect('mongodb://root:1234@localhost:27017')
    .then(() => {
        app.listen(3000, () => console.log('Servidor corriendo en puerto 3000'))
    }).catch((err) => {
        console.log('Error al conectar a la base de datos: ' + err);
    });