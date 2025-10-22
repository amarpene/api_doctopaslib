'use strict';
const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { Gerant } = require('../models');

const JWT_SECRET = process.env.JWT_SECRET || 'secret123'; // Utilise .env en prod

// Connexion
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const gerant = await Gerant.findOne({ where: { email } });
    if (!gerant) return res.status(401).json({ error: 'Identifiants invalides' });

    const isValid = await bcrypt.compare(password, gerant.password);
    if (!isValid) return res.status(401).json({ error: 'Identifiants invalides' });

    // Générer le token
    const token = jwt.sign(
      { id: gerant.id, email: gerant.email, role: 'gerant' },
      JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({ token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
