const express = require('express');
const router = express.Router();
const { Patient, Praticien, RendezVous, Gerant } = require('../models');
const authenticate = require('../middleware/auth');

// ✅ Route publique pour afficher tous les gérants
router.get('/gerants', async (_req, res) => {
  try {
    const gerants = await Gerant.findAll({
      //attributes: {
        //exclude: ['password', 'createdAt', 'updatedAt']
      //}
    });
    res.json(gerants);
  } catch (err) {
    console.error('Erreur lors de la récupération des gérants :', err);
    res.status(500).json({ error: 'Erreur serveur', details: err.message });
  }
});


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



// ✅ Liste des praticiens
router.get('/praticiens', async (_req, res) => {
  const praticiens = await Praticien.findAll();
  res.json(praticiens);
});   

// ✅ Voir un praticien
router.get('/praticiens/:id', async (req, res) => {
  const praticien = await Praticien.findByPk(req.params.id);
  if (!praticien) return res.status(404).json({ error: 'Non trouvé' });
  res.json(praticien);
});


// ✅ Modifier un praticien
router.put('/praticiens/:id', async (req, res) => {
  const praticien = await Praticien.findByPk(req.params.id);
  if (!praticien) return res.status(404).json({ error: 'Non trouvé' });
  await praticien.update(req.body);
  res.json(praticien);
});

// ✅ Supprimer un praticien
router.delete('/praticiens/:id', async (req, res) => {
  const praticien = await Praticien.findByPk(req.params.id);
  if (!praticien) return res.status(404).json({ error: 'Non trouvé' });
  await praticien.destroy();
  res.status(204).send();
}); 

// ✅ Liste des rendez-vous
router.get('/rendez-vous', async (_req, res) => {
  const rendezVous = await RendezVous.findAll();
  res.json(rendezVous);
});


// ✅ Voir un rendez-vous
router.get('/rendez-vous/:id', async (req, res) => {
  const rendezVous = await RendezVous.findByPk(req.params.id);
  if (!rendezVous) return res.status(404).json({ error: 'Non trouvé' });
  res.json(rendezVous);
});


// ✅ Modifier un rendez-vous
router.put('/rendez-vous/:id', async (req, res) => {
  const rendezVous = await RendezVous.findByPk(req.params.id);
  if (!rendezVous) return res.status(404).json({ error: 'Non trouvé' });
  await rendezVous.update(req.body);
  res.json(rendezVous);
});


// ✅ Supprimer un rendez-vous
router.delete('/rendez-vous/:id', async (req, res) => {
  const rendezVous = await RendezVous.findByPk(req.params.id);
  if (!rendezVous) return res.status(404).json({ error: 'Non trouvé' });
  await rendezVous.destroy();
  res.status(204).send();
});

// ✅ Voir tous les gérants
router.get('/gerants', async (_req, res) => {
  try {
    const gerants = await User.findAll({
      where: { role: 'gerant' },
      attributes: ['id', 'nom', 'email'] // ne retourne que les infos utiles
    });
    res.json(gerants);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur', details: err.message });
  }
});



module.exports = router;
