// Middleware centralizzato per la gestione degli errori.
// Express lo riconosce come error handler perché ha 4 parametri.
const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message: err.message || 'Errore interno del server',
    // Lo stack viene mostrato solo in sviluppo
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

module.exports = errorHandler;
