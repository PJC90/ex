require('dotenv').config();

const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 3000;

// Avvia il server solo dopo aver stabilito la connessione al database
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`🚀 Server in ascolto su http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Impossibile avviare il server:', error.message);
    process.exit(1);
  }
};

startServer();
