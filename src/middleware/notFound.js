// Intercetta tutte le rotte non gestite e passa un errore 404 all'error handler.
const notFound = (req, res, next) => {
  const error = new Error(`Rotta non trovata: ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

module.exports = notFound;
