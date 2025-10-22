'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Factures', {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true, allowNull: false },
      patientId: {
        type: Sequelize.INTEGER, allowNull: false,
        references: { model: 'Patients', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'CASCADE',
      },
      rendezVousId: {
        type: Sequelize.INTEGER, allowNull: true,
        references: { model: 'RendezVous', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'SET NULL',
      },
      amount: { type: Sequelize.DECIMAL(10, 2), allowNull: false },
      status: { type: Sequelize.STRING, allowNull: true },
      issuedAt: { type: Sequelize.DATEONLY, allowNull: false },
      dueAt: { type: Sequelize.DATEONLY, allowNull: true },
      paidAt: { type: Sequelize.DATE, allowNull: true },
      createdAt: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') },
      updatedAt: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') },
    });
  },
  async down(queryInterface) { await queryInterface.dropTable('Factures'); },
};