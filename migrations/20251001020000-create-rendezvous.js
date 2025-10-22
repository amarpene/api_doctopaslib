'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('RendezVous', {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true, allowNull: false },
      dateTime: { type: Sequelize.DATE, allowNull: false },
      status: { type: Sequelize.STRING, allowNull: true },
      notes: { type: Sequelize.TEXT, allowNull: true },
      patientId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'Patients', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      praticienId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'Praticiens', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      createdAt: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') },
      updatedAt: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') },
    });
    await queryInterface.addIndex('RendezVous', ['praticienId', 'dateTime'], { unique: true, name: 'uniq_praticien_datetime' });
  },

  async down(queryInterface) {
    await queryInterface.removeIndex('RendezVous', 'uniq_praticien_datetime');
    await queryInterface.dropTable('RendezVous');
  },
};