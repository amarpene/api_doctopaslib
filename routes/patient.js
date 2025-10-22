'use strict';
const express = require('express');
const router = express.Router();
const { Patient, RendezVous, Facture } = require('../models');

// Créer un compte patient
router.post('/register', async (req, res) => {
  try {
    const patient = await Patient.create(req.body);
    res.status(201).json(patient);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Supprimer un compte patient
router.delete('/:id', async (req, res) => {
  try {
    const patient = await Patient.findByPk(req.params.id);
    if (!patient) return res.status(404).json({ error: 'Patient non trouvé' });

    await patient.destroy();
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Prendre un rendez-vous
router.post('/:id/rendezvous', async (req, res) => {
  try {
    const patient = await Patient.findByPk(req.params.id);
    if (!patient) return res.status(404).json({ error: 'Patient non trouvé' });

    const rdv = await RendezVous.create({
      ...req.body,
      patientId: patient.id,
    });

    res.status(201).json(rdv);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Consulter ses rendez-vous
router.get('/:id/rendezvous', async (req, res) => {
  try {
    const rdvs = await RendezVous.findAll({
      where: { patientId: req.params.id },
    });
    res.json(rdvs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Supprimer un rendez-vous
router.delete('/:id/rendezvous/:rdvId', async (req, res) => {
  try {
    const rdv = await RendezVous.findOne({
      where: {
        id: req.params.rdvId,
        patientId: req.params.id,
      },
    });
    if (!rdv) return res.status(404).json({ error: 'Rendez-vous non trouvé' });

    await rdv.destroy();
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Consulter ses factures
router.get('/:id/factures', async (req, res) => {
  try {
    const factures = await Facture.findAll({
      where: { patientId: req.params.id },
    });
    res.json(factures);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
