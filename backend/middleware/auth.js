// backend/middleware/auth.js  (à créer)
const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, message: 'Authentication required: No token provided' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, 'yourSecretKey'); // Utilisez la même clé secrète
    req.user = decoded; // Met l'utilisateur décodé dans l'objet req pour les routes suivantes
    next(); // Passe au prochain middleware ou route
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Invalid token', error: error.message });
  }
};

module.exports = authMiddleware;