const express = require('express');
const router = express.Router();
const { Gerant } = require('../models');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const secret = process.env.JWT_SECRET || 'secret_key';

router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const gerant = await Gerant.findOne({ where: { email } });

    if (!gerant) {
      return res.status(401).json({ error: 'Email incorrect' });
    }

    const isPasswordValid = await bcrypt.compare(password, gerant.password);

    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Mot de passe incorrect' });
    }

    const token = jwt.sign(
      { id: gerant.id, role: 'gerant' },
      secret,
      { expiresIn: '1d' }
    );

    res.json({ token });
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
});


module.exports = router;
