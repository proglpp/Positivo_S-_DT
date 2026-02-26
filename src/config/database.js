const mongoose = require('mongoose');
const logger = require('../utils/logger');

async function connectDatabase(mongoUri) {
  try {
    await mongoose.connect(mongoUri, {
      autoIndex: true
    });
    logger.info({ message: 'Conectado ao MongoDB com sucesso', mongoUri });
  } catch (error) {
    logger.error({
      message: 'Erro ao conectar ao MongoDB',
      error: error.message
    });
    throw error;
  }
}

module.exports = {
  connectDatabase
};

