const jwt = require('jsonwebtoken');
const { Gerant } = require('../models');

const secret = process.env.JWT_SECRET || 'secret_key'; // 🔐 Sécurise dans .env

const authenticate = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Token manquant ou invalide' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, secret);
    const gerant = await Gerant.findByPk(decoded.id);

    if (!gerant) return res.status(401).json({ error: 'Gérant non trouvé' });

    req.gerant = gerant; // on l'attache à la requête
    next();
  } catch (err) {
    res.status(401).json({ error: 'Token invalide ou expiré' });
  }
};

module.exports = authenticate;
