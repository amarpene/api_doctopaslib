'use strict';
const express = require('express');
const router = express.Router();
const { RendezVous } = require('../models');

// Create
router.post('/', async (req, res) => {
  try {
    const item = await RendezVous.create(req.body);
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Read all
router.get('/', async (_req, res) => {
  try {
    const items = await RendezVous.findAll();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Read one
router.get('/:id', async (req, res) => {
  try {
    const item = await RendezVous.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: 'Rendez-vous non trouvé' });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update
router.put('/:id', async (req, res) => {
  try {
    const item = await RendezVous.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: 'Rendez-vous non trouvé' });
    await item.update(req.body);
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete
router.delete('/:id', async (req, res) => {
  try {
    const item = await RendezVous.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: 'Rendez-vous non trouvé' });
    await item.destroy();
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;