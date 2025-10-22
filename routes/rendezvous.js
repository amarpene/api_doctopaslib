'use strict';
const express = require('express');
const router = express.Router();
const { RendezVous } = require('../models');

// Créer un rendez-vous (usage général)
router.post('/', async (req, res) => {
  try {
    const rdv = await RendezVous.create(req.body);
    res.status(201).json(rdv);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Tous les rendez-vous
router.get('/', async (_req, res) => {
  try {
    const rdvs = await RendezVous.findAll();
    res.json(rdvs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Un rendez-vous
router.get('/:id', async (req, res) => {
  try {
    const rdv = await RendezVous.findByPk(req.params.id);
    if (!rdv) return res.status(404).json({ error: 'Rendez-vous non trouvé' });
    res.json(rdv);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Modifier un rendez-vous
router.put('/:id', async (req, res) => {
  try {
    const rdv = await RendezVous.findByPk(req.params.id);
    if (!rdv) return res.status(404).json({ error: 'Rendez-vous non trouvé' });

    await rdv.update(req.body);
    res.json(rdv);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Supprimer un rendez-vous
router.delete('/:id', async (req, res) => {
  try {
    const rdv = await RendezVous.findByPk(req.params.id);
    if (!rdv) return res.status(404).json({ error: 'Rendez-vous non trouvé' });

    await rdv.destroy();
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
