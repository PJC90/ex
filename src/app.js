const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const errorHandler = require('./middleware/errorHandler');
const notFound = require('./middleware/notFound');

const app = express();

// --- Middleware globali ---
app.use(cors());                          // abilita CORS per tutte le origini
app.use(express.json());                  // parsing del body JSON
app.use(express.urlencoded({ extended: true })); // parsing form-urlencoded

// --- Healthcheck ---
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', uptime: process.uptime() });
});

// --- Rotte applicative ---
app.get('/api', (req, res) => {
  res.json({ message: 'API attiva e funzionante 🎉' });
});
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

// --- Gestione 404 ed errori (devono stare in fondo) ---
app.use(notFound);
app.use(errorHandler);

module.exports = app;
