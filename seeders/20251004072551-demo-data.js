'use strict';

const { faker } = require('@faker-js/faker');
const bcrypt = require('bcrypt');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const { Patient, Praticien, RendezVous, Facture, Gerant } = require('../models');

    console.log('Seeding data...');

    // 1) Créer des Praticiens (10 praticiens)
    const praticiens = [];
    for (let i = 0; i < 10; i++) {
      praticiens.push({
        firstname: faker.person.firstName(),
        lastname: faker.person.lastName(),
        email: faker.internet.email(),
        phone: faker.phone.number(),
        specialty: faker.helpers.arrayElement([
          'Médecine générale', 'Cardiologie', 'Dermatologie', 'Gynécologie',
          'Pédiatrie', 'Psychiatrie', 'Orthopédie', 'Ophtalmologie',
          'Neurologie', 'Radiologie', 'Anesthésie', 'Chirurgie générale',
          'Endocrinologie', 'Gastro-entérologie', 'Pneumologie',
          'Rhumatologie', 'Urologie', 'ORL', 'Oncologie', 'Médecine interne'
        ]),
        createdAt: new Date(),
        updatedAt: new Date()
      });
    }
    await Praticien.bulkCreate(praticiens);
    console.log('✅ 10 praticiens créés');

    // 2) Créer des Patients (20 patients)
    const patients = [];
    for (let i = 0; i < 20; i++) {
      const password = await bcrypt.hash('password123', 10); // Optionnel
      patients.push({
        firstname: faker.person.firstName(),
        lastname: faker.person.lastName(),
        email: faker.internet.email(),
        phone: faker.phone.number(),
        birthdate: faker.date.birthdate({ min: 18, max: 80, mode: 'age' }),
        password, // <- Ajouter ce champ si le modèle le permet
        createdAt: new Date(),
        updatedAt: new Date()
      });
    }
    await Patient.bulkCreate(patients);
    console.log('✅ 20 patients créés');

    // 3) Récupérer les IDs créés
    const allPraticiens = await Praticien.findAll();
    const allPatients = await Patient.findAll();

    // 4) Créer des Rendez-vous (50 rendez-vous)
    const rendezVous = [];
    for (let i = 0; i < 50; i++) {
      const patient = faker.helpers.arrayElement(allPatients);
      const praticien = faker.helpers.arrayElement(allPraticiens);

      const dateTime = faker.date.between({
        from: new Date('2024-01-01'),
        to: new Date('2024-12-31')
      });

      rendezVous.push({
        dateTime,
        status: faker.helpers.arrayElement(['pending', 'confirmed', 'cancelled']),
        notes: faker.helpers.maybe(() => faker.lorem.sentence(), { probability: 0.7 }),
        patientId: patient.id,
        praticienId: praticien.id,
        createdAt: new Date(),
        updatedAt: new Date()
      });
    }
    await RendezVous.bulkCreate(rendezVous);
    console.log('✅ 50 rendez-vous créés');

    // 5) Récupérer les rendez-vous créés
    const allRendezVous = await RendezVous.findAll();

    // 6) Créer des Factures (25 factures)
    const factures = [];
    for (let i = 0; i < 25; i++) {
      const patient = faker.helpers.arrayElement(allPatients);
      const rendezVous = faker.helpers.maybe(() => 
        faker.helpers.arrayElement(allRendezVous), 
        { probability: 0.8 }
      );

      const issuedAt = faker.date.between({
        from: new Date('2024-01-01'),
        to: new Date('2024-12-31')
      });

      const dueAt = new Date(issuedAt);
      dueAt.setDate(dueAt.getDate() + 30);

      const paidAt = faker.helpers.maybe(() => 
        faker.date.between({ from: issuedAt, to: dueAt }), 
        { probability: 0.7 }
      );

      factures.push({
        patientId: patient.id,
        rendezVousId: rendezVous ? rendezVous.id : null,
        amount: faker.number.float({ min: 25, max: 150, fractionDigits: 2 }),
        status: paidAt ? 'paid' : faker.helpers.arrayElement(['draft', 'issued', 'cancelled']),
        issuedAt,
        dueAt,
        paidAt,
        createdAt: new Date(),
        updatedAt: new Date()
      });
    }
    await Facture.bulkCreate(factures);
    console.log('✅ 25 factures créées');

    // 7) Créer des Gérants (10 gérants avec mot de passe hashé)
    const gerants = [];
for (let i = 0; i < 10; i++) {
  const passwordHash = await bcrypt.hash('password', 10); // mot de passe par défaut

  gerants.push({
    firstname: faker.person.firstName(),
    lastname: faker.person.lastName(),
    email: faker.internet.email(),
    phone: faker.phone.number(),
    password: passwordHash, // ✅ Hash du mot de passe
    createdAt: new Date(),
    updatedAt: new Date()
  });
}
    
    await Gerant.bulkCreate(gerants);
    console.log('✅ 10 gérants créés avec mot de passe hashé');

    console.log('🎉 Seeding terminé avec succès !');
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Factures', null, {});
    await queryInterface.bulkDelete('RendezVous', null, {});
    await queryInterface.bulkDelete('Patients', null, {});
    await queryInterface.bulkDelete('Praticiens', null, {});
    await queryInterface.bulkDelete('Gerants', null, {});
    console.log('🗑️ Données de démo supprimées');
  }
};
