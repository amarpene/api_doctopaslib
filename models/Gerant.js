'use strict';

module.exports = (sequelize, DataTypes) => {
  const Gerant = sequelize.define('Gerant', {
    firstname: DataTypes.STRING,
    lastname: DataTypes.STRING,
    email: DataTypes.STRING,
    phone: DataTypes.STRING,
    password: DataTypes.STRING,
  }, {});

  // Avant la création, on hash le password
  Gerant.beforeCreate(async (gerant) => {
    if (gerant.password) {
      gerant.password = await bcrypt.hash(gerant.password, 10);
    }
  });

  return Gerant;
};



const bcrypt = require('bcryptjs');

module.exports = (sequelize, DataTypes) => {
  const Gerant = sequelize.define('Gerant', {
    firstname: DataTypes.STRING,
    lastname: DataTypes.STRING,
    email: { type: DataTypes.STRING, unique: true },
    phone: DataTypes.STRING,
    password: DataTypes.STRING,
  });

  // Hash du mot de passe avant sauvegarde
  Gerant.beforeCreate(async (gerant, options) => {
    gerant.password = await bcrypt.hash(gerant.password, 10);
  });

  return Gerant;
};
