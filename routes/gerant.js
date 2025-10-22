const express = require('express');
const router = express.Router();
const { Patient, Praticien, RendezVous } = require('../models');
const authenticate = require('../middleware/auth');

// Toutes les routes ici sont protégées
router.use(authenticate);

// ✅ Liste des patients
router.get('/patients', async (_req, res) => {
  const patients = await Patient.findAll();
  res.json(patients);
});

// ✅ Voir un patient
router.get('/patients/:id', async (req, res) => {
  const patient = await Patient.findByPk(req.params.id);
  if (!patient) return res.status(404).json({ error: 'Non trouvé' });
  res.json(patient);
});

// ✅ Modifier un patient
router.put('/patients/:id', async (req, res) => {
  const patient = await Patient.findByPk(req.params.id);
  if (!patient) return res.status(404).json({ error: 'Non trouvé' });

  await patient.update(req.body);
  res.json(patient);
});

// ✅ Supprimer un patient
router.delete('/patients/:id', async (req, res) => {
  const patient = await Patient.findByPk(req.params.id);
  if (!patient) return res.status(404).json({ error: 'Non trouvé' });

  await patient.destroy();
  res.status(204).send();
});

// ➕ Ajoute ici les routes pour les praticiens et rendez-vous
// ex: router.get('/praticiens', ...)
module.exports = router;
