const jwt = require('jsonwebtoken');
const User = require('../models/user.model');

// Protegge le rotte: richiede un header "Authorization: Bearer <token>" valido
const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      const error = new Error('Token di autenticazione mancante');
      error.statusCode = 401;
      throw error;
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);
    if (!user) {
      const error = new Error('Utente non trovato');
      error.statusCode = 401;
      throw error;
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      error.statusCode = 401;
      error.message = 'Token non valido o scaduto';
    }
    next(error);
  }
};

module.exports = protect;
