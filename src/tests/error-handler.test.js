const express = require('express');
const request = require('supertest');

jest.mock('../utils/logger', () => ({
  error: jest.fn(),
  info: jest.fn()
}));

const errorHandler = require('../middleware/error-handler');
const logger = require('../utils/logger');

describe('Error Handler Middleware', () => {
  it('deve retornar 500 e mensagem padrão quando não há statusCode', async () => {
    const app = express();

    app.get('/erro', () => {
      throw new Error('Erro inesperado');
    });

    app.use(errorHandler);

    const response = await request(app).get('/erro').expect(500);

    expect(response.body).toHaveProperty('message', 'Erro inesperado');
    expect(logger.error).toHaveBeenCalled();
  });

  it('deve usar statusCode e details quando fornecidos', async () => {
    const app = express();

    app.get('/erro-validacao', (_req, _res, next) => {
      const err = new Error('Validation error');
      err.statusCode = 400;
      err.details = ['Campo obrigatório'];
      next(err);
    });

    app.use(errorHandler);

    const response = await request(app).get('/erro-validacao').expect(400);

    expect(response.body).toHaveProperty('message', 'Validation error');
    expect(response.body).toHaveProperty('details');
    expect(logger.error).toHaveBeenCalled();
  });
});

