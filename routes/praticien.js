'use strict';
const express = require('express');
const router = express.Router();
const { Praticien } = require('../models');

// Create
router.post('/', async (req, res) => {
  try {
    const praticien = await Praticien.create(req.body);
    res.status(201).json(praticien);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Read all
router.get('/', async (_req, res) => {
  try {
    const praticiens = await Praticien.findAll();
    res.json(praticiens);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Read one
router.get('/:id', async (req, res) => {
  try {
    const praticien = await Praticien.findByPk(req.params.id);
    if (!praticien) return res.status(404).json({ error: 'Praticien not found' });
    res.json(praticien);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update
router.put('/:id', async (req, res) => {
  try {
    const praticien = await Praticien.findByPk(req.params.id);
    if (!praticien) return res.status(404).json({ error: 'Praticien not found' });
    await praticien.update(req.body);
    res.json(praticien);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete
router.delete('/:id', async (req, res) => {
  try {
    const praticien = await Praticien.findByPk(req.params.id);
    if (!praticien) return res.status(404).json({ error: 'Praticien not found' });
    await praticien.destroy();
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;