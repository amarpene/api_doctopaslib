'use strict';
const express = require('express');
const router = express.Router();
const { Facture } = require('../models');

// Créer une facture
router.post('/', async (req, res) => {
  try {
    const facture = await Facture.create(req.body);
    res.status(201).json(facture);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Toutes les factures
router.get('/', async (_req, res) => {
  try {
    const factures = await Facture.findAll();
    res.json(factures);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Une facture
router.get('/:id', async (req, res) => {
  try {
    const facture = await Facture.findByPk(req.params.id);
    if (!facture) return res.status(404).json({ error: 'Facture non trouvée' });
    res.json(facture);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Modifier une facture
router.put('/:id', async (req, res) => {
  try {
    const facture = await Facture.findByPk(req.params.id);
    if (!facture) return res.status(404).json({ error: 'Facture non trouvée' });

    await facture.update(req.body);
    res.json(facture);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Supprimer une facture
router.delete('/:id', async (req, res) => {
  try {
    const facture = await Facture.findByPk(req.params.id);
    if (!facture) return res.status(404).json({ error: 'Facture non trouvée' });

    await facture.destroy();
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
