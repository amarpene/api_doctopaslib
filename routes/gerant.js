'use strict';

const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const { Gerant } = require('../models');

const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';

// Route login gérant
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    // Trouver le gérant par email
    const gerant = await Gerant.findOne({ where: { email } });

    if (!gerant) {
      return res.status(401).json({ error: 'Email ou mot de passe incorrect' });
    }

    // Comparer le password avec bcrypt
    const validPassword = await bcrypt.compare(password, gerant.password);

    if (!validPassword) {
      return res.status(401).json({ error: 'Email ou mot de passe incorrect' });
    }

    // Générer un token JWT
    const token = jwt.sign(
      {
        id: gerant.id,
        email: gerant.email,
        firstname: gerant.firstname,
        lastname: gerant.lastname,
      },
      JWT_SECRET,
      { expiresIn: '1h' }
    );

    // Répondre avec le token
    res.json({ token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});





// ------------------- GERANTS ------------------- //

// Voir tous les gérants
router.get('/', async (_req, res) => {
  try {
    const gerants = await Gerant.findAll();
    res.json(gerants);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Voir un gérant
router.get('/:id', async (req, res) => {
  try {
    const gerant = await Gerant.findByPk(req.params.id);
    if (!gerant) return res.status(404).json({ error: 'Gérant non trouvé' });
    res.json(gerant);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Modifier un gérant
router.put('/:id', async (req, res) => {
  try {
    const gerant = await Gerant.findByPk(req.params.id);
    if (!gerant) return res.status(404).json({ error: 'Gérant non trouvé' });
    await gerant.update(req.body);
    res.json(gerant);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Supprimer un gérant
router.delete('/:id', async (req, res) => {
  try {
    const gerant = await Gerant.findByPk(req.params.id);
    if (!gerant) return res.status(404).json({ error: 'Gérant non trouvé' });
    await gerant.destroy();
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ------------------- PATIENTS ------------------- //

// Voir tous les patients
router.get('/', async (_req, res) => {
  try {
    const patients = await Patient.findAll();
    res.json(patients);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Voir un patient
router.get('/:id', async (req, res) => {
  try {
    const patient = await Patient.findByPk(req.params.id);
    if (!patient) return res.status(404).json({ error: 'Patient non trouvé' });
    res.json(patient);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Modifier un patient
router.put('/:id', async (req, res) => {
  try {
    const patient = await Patient.findByPk(req.params.id);
    if (!patient) return res.status(404).json({ error: 'Patient non trouvé' });
    await patient.update(req.body);
    res.json(patient);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Supprimer un patient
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

// Voir les rendez-vous d’un patient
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

// ------------------- PRATICIENS ------------------- //

// Voir tous les praticiens
router.get('/', async (_req, res) => {
  try {
    const praticiens = await Praticien.findAll();
    res.json(praticiens);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Ajouter un praticien
router.post('/', async (req, res) => {
  try {
    const praticien = await Praticien.create(req.body);
    res.status(201).json(praticien);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Modifier un praticien
router.put('/:id', async (req, res) => {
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
router.delete('s/:id', async (req, res) => {
  try {
    const praticien = await Praticien.findByPk(req.params.id);
    if (!praticien) return res.status(404).json({ error: 'Praticien non trouvé' });
    await praticien.destroy();
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Voir les rendez-vous d’un praticien
router.get('/:id/rendezvous', async (req, res) => {
  try {
    const rdvs = await RendezVous.findAll({
      where: { praticienId: req.params.id },
    });
    res.json(rdvs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ------------------- RENDEZ-VOUS ------------------- //

// Voir tous les rendez-vous
router.get('/', async (_req, res) => {
  try {
    const rdvs = await RendezVous.findAll();
    res.json(rdvs);
  } catch (err) {
    res.status(500).json({ error: err.message });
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

// Créer un rendez-vous pour un patient
router.post('/', async (req, res) => {
  try {
    const rdv = await RendezVous.create(req.body); // { dateTime, patientId, praticienId }
    res.status(201).json(rdv);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

const authenticateToken = require('../middleware/auth');

// Appliquer l’auth middleware à toutes les routes
router.use(authenticateToken);


module.exports = router;
