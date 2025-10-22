'use strict';
const express = require('express');
const bodyParser = require('body-parser');
const db = require('./models');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());

db.sequelize.sync().then(() => {
  console.log('Database connected');
});

// Define routes here
const patientRoutes = require('./routes/patient');
app.use('/patient', patientRoutes);

const praticienRoutes = require('./routes/praticien');
app.use('/praticien', praticienRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

const rendezvousRoutes = require('./routes/rendezvous');
app.use('/rendezvous', rendezvousRoutes);

const factureRoutes = require('./routes/facture');
app.use('/facture', factureRoutes);

const gerantRoutes = require('./routes/gerant');
app.use('/gerant', gerantRoutes);

const authRoutes = require('./routes/auth');
//const gerantRoutes = require('./routes/gerant');

app.use('/api/auth', authRoutes);
app.use('/api/gerant', gerantRoutes); // Protégé par JWT


module.exports = app;


