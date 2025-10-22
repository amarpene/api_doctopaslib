'use strict';

const express = require('express');
const bodyParser = require('body-parser');
const db = require('./models');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());

db.sequelize.sync().then(() => {
  console.log('✅ Database connected');
});

// Import des routes
const patientRoutes = require('./routes/patient');
const praticienRoutes = require('./routes/praticien');
const rendezvousRoutes = require('./routes/rendezvous');
const factureRoutes = require('./routes/facture');
const gerantRoutes = require('./routes/gerant'); 
const authRoutes = require('./routes/auth');

// Utilisation des routes
app.use('/patient', patientRoutes);
app.use('/praticien', praticienRoutes);
app.use('/rendezvous', rendezvousRoutes);
app.use('/facture', factureRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/gerant', gerantRoutes); 
// Lancement du serveur
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});

module.exports = app;
