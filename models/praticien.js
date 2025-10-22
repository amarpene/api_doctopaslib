'use strict';
module.exports = (sequelize, DataTypes) => {
  const Praticien = sequelize.define(
    'Praticien',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      firstname: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      lastname: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: true,
        unique: true,
        validate: {
          isEmail: true,
        },
      },
      phone: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      specialty: {
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    {
      tableName: 'Praticiens',
      timestamps: true,
      underscored: false,
    }
  );

  Praticien.associate = function associate(models) {
    // Define associations here when other models exist
  };

  return Praticien;
};


