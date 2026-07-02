const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    throw new Error('Variabile MONGO_URI mancante nel file .env');
  }

  // Mongoose 8: niente più opzioni deprecate (useNewUrlParser, ecc.)
  const conn = await mongoose.connect(uri);

  console.log(`✅ MongoDB connesso: ${conn.connection.host}/${conn.connection.name}`);

  // Log di eventuali errori dopo la connessione iniziale
  mongoose.connection.on('error', (err) => {
    console.error('Errore connessione MongoDB:', err.message);
  });

  return conn;
};

module.exports = connectDB;
