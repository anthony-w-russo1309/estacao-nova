const mongoose = require('mongoose');

/**
 * Realiza a conexão com o MongoDB usando a URI definida em ambiente.
 */
const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error('A variável MONGO_URI não foi definida no ambiente.');
  }

  await mongoose.connect(mongoUri);
};

module.exports = connectDB;
