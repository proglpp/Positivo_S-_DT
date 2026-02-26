const {
  createClientService,
  listClientsService,
  getClientByIdService,
  updateClientPutService,
  updateClientPatchService,
  deleteClientService
} = require('../services/client.service');
const logger = require('../utils/logger');

async function createClientHandler(req, res, next) {
  try {
    const client = await createClientService(req.body);
    res.status(201).json(client);
  } catch (error) {
    logger.error({ message: 'Erro ao criar cliente', error: error.message });
    next(error);
  }
}

async function listClientsHandler(_req, res, next) {
  try {
    const clients = await listClientsService();
    res.json(clients);
  } catch (error) {
    logger.error({ message: 'Erro ao listar clientes', error: error.message });
    next(error);
  }
}

async function getClientByIdHandler(req, res, next) {
  try {
    const client = await getClientByIdService(req.params.id);
    res.json(client);
  } catch (error) {
    logger.error({
      message: 'Erro ao buscar cliente por id',
      error: error.message,
      id: req.params.id
    });
    next(error);
  }
}

async function updateClientPutHandler(req, res, next) {
  try {
    const client = await updateClientPutService(req.params.id, req.body);
    res.json(client);
  } catch (error) {
    logger.error({
      message: 'Erro ao atualizar cliente (PUT)',
      error: error.message,
      id: req.params.id
    });
    next(error);
  }
}

async function updateClientPatchHandler(req, res, next) {
  try {
    const client = await updateClientPatchService(req.params.id, req.body);
    res.json(client);
  } catch (error) {
    logger.error({
      message: 'Erro ao atualizar cliente (PATCH)',
      error: error.message,
      id: req.params.id
    });
    next(error);
  }
}

async function deleteClientHandler(req, res, next) {
  try {
    await deleteClientService(req.params.id);
    res.status(204).send();
  } catch (error) {
    logger.error({
      message: 'Erro ao deletar cliente',
      error: error.message,
      id: req.params.id
    });
    next(error);
  }
}

module.exports = {
  createClientHandler,
  listClientsHandler,
  getClientByIdHandler,
  updateClientPutHandler,
  updateClientPatchHandler,
  deleteClientHandler
};

