'use strict';
const express = require('express');
const router = express.Router();
const { Facture } = require('../models');

// Create
router.post('/', async (req, res) => {
  try {
    const item = await Facture.create(req.body);
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Read all
router.get('/', async (_req, res) => {
  try {
    const items = await Facture.findAll();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Read one
router.get('/:id', async (req, res) => {
  try {
    const item = await Facture.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: 'Facture non trouvée' });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update
router.put('/:id', async (req, res) => {
  try {
    const item = await Facture.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: 'Facture non trouvée' });
    await item.update(req.body);
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete
router.delete('/:id', async (req, res) => {
  try {
    const item = await Facture.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: 'Facture non trouvée' });
    await item.destroy();
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;