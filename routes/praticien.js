'use strict';
const express = require('express');
const router = express.Router();
const { Praticien, Patient, RendezVous, Disponibilite } = require('../models');

// Créer un praticien (inscription ou admin)
router.post('/', async (req, res) => {
  try {
    const praticien = await Praticien.create(req.body);
    res.status(201).json(praticien);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Voir tous les praticiens
router.get('/', async (_req, res) => {
  try {
    const praticiens = await Praticien.findAll();
    res.json(praticiens);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Voir un praticien
router.get('/:id', async (req, res) => {
  try {
    const praticien = await Praticien.findByPk(req.params.id);
    if (!praticien) return res.status(404).json({ error: 'Praticien not found' });
    res.json(praticien);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Modifier la fiche du praticien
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

// Voir tous les patients
router.get('/:id/patients', async (_req, res) => {
  try {
    const patients = await Patient.findAll();
    res.json(patients);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Voir un patient
router.get('/:id/patients/:patientId', async (req, res) => {
  try {
    const patient = await Patient.findByPk(req.params.patientId);
    if (!patient) return res.status(404).json({ error: 'Patient non trouvé' });
    res.json(patient);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Modifier un patient
router.put('/:id/patients/:patientId', async (req, res) => {
  try {
    const patient = await Patient.findByPk(req.params.patientId);
    if (!patient) return res.status(404).json({ error: 'Patient non trouvé' });
    await patient.update(req.body);
    res.json(patient);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Voir les rendez-vous d’un patient
router.get('/:id/patients/:patientId/rendezvous', async (req, res) => {
  try {
    const rdvs = await RendezVous.findAll({
      where: { patientId: req.params.patientId }
    });
    res.json(rdvs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Voir les rendez-vous du praticien
router.get('/:id/rendezvous', async (req, res) => {
  try {
    const rdvs = await RendezVous.findAll({
      where: { praticienId: req.params.id }
    });
    res.json(rdvs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Voir tous les rendez-vous
router.get('/:id/all-rendezvous', async (_req, res) => {
  try {
    const rdvs = await RendezVous.findAll();
    res.json(rdvs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Supprimer un rendez-vous
router.delete('/:id/rendezvous/:rdvId', async (req, res) => {
  try {
    const rdv = await RendezVous.findByPk(req.params.rdvId);
    if (!rdv) return res.status(404).json({ error: 'Rendez-vous non trouvé' });
    await rdv.destroy();
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Prendre un rendez-vous pour un patient
router.post('/:id/rendezvous', async (req, res) => {
  try {
    const rdv = await RendezVous.create({
      ...req.body,
      praticienId: req.params.id,
    });
    res.status(201).json(rdv);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Définir des plages de rendez-vous
router.post('/:id/disponibilites', async (req, res) => {
  try {
    const disponibilite = await Disponibilite.create({
      ...req.body,
      praticienId: req.params.id,
    });
    res.status(201).json(disponibilite);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Voir les plages de disponibilité du praticien
router.get('/:id/disponibilites', async (req, res) => {
  try {
    const dispo = await Disponibilite.findAll({
      where: { praticienId: req.params.id }
    });
    res.json(dispo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
