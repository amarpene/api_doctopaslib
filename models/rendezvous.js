'use strict';
module.exports = (sequelize, DataTypes) => {
  const RendezVous = sequelize.define(
    'RendezVous',
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true, allowNull: false },
      dateTime: { type: DataTypes.DATE, allowNull: false },
      status: { type: DataTypes.STRING, allowNull: true },
      notes: { type: DataTypes.TEXT, allowNull: true },
      patientId: { type: DataTypes.INTEGER, allowNull: false },
      praticienId: { type: DataTypes.INTEGER, allowNull: false },
    },
    { tableName: 'RendezVous', timestamps: true }
  );

  RendezVous.associate = function(models) {
    if (models.Patient) {
      RendezVous.belongsTo(models.Patient, { foreignKey: 'patientId', as: 'patient', onDelete: 'CASCADE' });
    }
    if (models.Praticien) {
      RendezVous.belongsTo(models.Praticien, { foreignKey: 'praticienId', as: 'praticien', onDelete: 'CASCADE' });
    }
  };

  return RendezVous;
};