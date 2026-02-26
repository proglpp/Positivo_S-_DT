const dotenv = require('dotenv');
const app = require('./app');
const { connectDatabase } = require('./config/database');
const logger = require('./utils/logger');

dotenv.config();

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/clientes_db';

async function startServer() {
  try {
    await connectDatabase(MONGO_URI);

    app.listen(PORT, () => {
      logger.info({
        message: 'Servidor iniciado',
        port: PORT
      });
      // eslint-disable-next-line no-console
      console.log(`Servidor rodando na porta ${PORT}`);
    });
  } catch (error) {
    logger.error({
      message: 'Falha ao iniciar o servidor',
      error: error.message
    });
    process.exit(1);
  }
}

startServer();

