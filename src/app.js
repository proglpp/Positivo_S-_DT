const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const dotenv = require('dotenv');
const clientRoutes = require('./routes/client.routes');
const errorHandler = require('./middleware/error-handler');
const openapiSpecification = require('./config/swagger');
const logger = require('./utils/logger');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use((req, _res, next) => {
  logger.info({
    message: 'HTTP Request',
    method: req.method,
    path: req.path,
    query: req.query,
    body: req.body
  });
  next();
});

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openapiSpecification));

app.use(clientRoutes);

app.use(errorHandler);

module.exports = app;

