'use strict';
const express = require('express');
const router = express.Router();
const { Patient, Praticien, RendezVous } = require('../models');

// ------------------- PATIENTS ------------------- //

// ✅ Voir tous les patients
router.get('/patients', async (_req, res) => {
  try {
    const patients = await Patient.findAll();
    res.json(patients);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Voir un patient
router.get('/patients/:id', async (req, res) => {
  try {
    const patient = await Patient.findByPk(req.params.id);
    if (!patient) return res.status(404).json({ error: 'Patient non trouvé' });
    res.json(patient);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Modifier un patient
router.put('/patients/:id', async (req, res) => {
  try {
    const patient = await Patient.findByPk(req.params.id);
    if (!patient) return res.status(404).json({ error: 'Patient non trouvé' });
    await patient.update(req.body);
    res.json(patient);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ✅ Supprimer un patient
router.delete('/patients/:id', async (req, res) => {
  try {
    const patient = await Patient.findByPk(req.params.id);
    if (!patient) return res.status(404).json({ error: 'Patient non trouvé' });
    await patient.destroy();
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Voir les rendez-vous d’un patient
router.get('/patients/:id/rendezvous', async (req, res) => {
  try {
    const rdvs = await RendezVous.findAll({
      where: { patientId: req.params.id },
    });
    res.json(rdvs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ------------------- RENDEZ-VOUS ------------------- //

// Voir tous les rendez-vous
router.get('/rendezvous', async (_req, res) => {
  try {
    const rdvs = await RendezVous.findAll();
    res.json(rdvs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Voir les rendez-vous d’un praticien
router.get('/praticiens/:id/rendezvous', async (req, res) => {
  try {
    const rdvs = await RendezVous.findAll({
      where: { praticienId: req.params.id },
    });
    res.json(rdvs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Supprimer un rendez-vous
router.delete('/rendezvous/:id', async (req, res) => {
  try {
    const rdv = await RendezVous.findByPk(req.params.id);
    if (!rdv) return res.status(404).json({ error: 'Rendez-vous non trouvé' });
    await rdv.destroy();
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Créer un rendez-vous pour un patient
router.post('/rendezvous', async (req, res) => {
  try {
    const rdv = await RendezVous.create(req.body); // { date, patientId, praticienId }
    res.status(201).json(rdv);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ------------------- PRATICIENS ------------------- //

// Voir tous les praticiens
router.get('/praticien', async (_req, res) => {
  try {
    const praticiens = await Praticien.findAll();
    res.json(praticiens);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Ajouter un praticien
router.post('/praticien', async (req, res) => {
  try {
    const praticien = await Praticien.create(req.body);
    res.status(201).json(praticien);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Modifier un praticien
router.put('/praticien/:id', async (req, res) => {
  try {
    const praticien = await Praticien.findByPk(req.params.id);
    if (!praticien) return res.status(404).json({ error: 'Praticien non trouvé' });
    await praticien.update(req.body);
    res.json(praticien);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Supprimer un praticien
router.delete('/praticien/:id', async (req, res) => {
  try {
    const praticien = await Praticien.findByPk(req.params.id);
    if (!praticien) return res.status(404).json({ error: 'Praticien non trouvé' });
    await praticien.destroy();
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
