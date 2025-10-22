'use strict';
module.exports = (sequelize, DataTypes) => {
  const Facture = sequelize.define(
    'Facture',
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true, allowNull: false },
      patientId: { type: DataTypes.INTEGER, allowNull: false },
      rendezVousId: { type: DataTypes.INTEGER, allowNull: true },
      amount: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
      status: { type: DataTypes.STRING, allowNull: true },
      issuedAt: { type: DataTypes.DATEONLY, allowNull: false },
      dueAt: { type: DataTypes.DATEONLY, allowNull: true },
      paidAt: { type: DataTypes.DATE, allowNull: true },
    },
    { tableName: 'Factures', timestamps: true }
  );

  Facture.associate = function(models) {
    if (models.Patient) {
      Facture.belongsTo(models.Patient, { foreignKey: 'patientId', as: 'patient', onDelete: 'CASCADE' });
    }
    if (models.RendezVous) {
      Facture.belongsTo(models.RendezVous, { foreignKey: 'rendezVousId', as: 'rendezVous', onDelete: 'SET NULL' });
    }
  };

  return Facture;
};