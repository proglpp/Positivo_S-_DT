const Joi = require('joi');
const {
  createClient,
  findAllClients,
  findClientById,
  updateClientById,
  deleteClientById
} = require('../repositories/client.repository');

const createClientSchema = Joi.object({
  name: Joi.string().min(2).max(255).required(),
  email: Joi.string().email().required(),
  document: Joi.string().min(3).max(50).required()
});

const updateClientPutSchema = Joi.object({
  name: Joi.string().min(2).max(255).required(),
  email: Joi.string().email().required(),
  document: Joi.string().min(3).max(50).required()
});

const updateClientPatchSchema = Joi.object({
  name: Joi.string().min(2).max(255),
  email: Joi.string().email(),
  document: Joi.string().min(3).max(50)
}).min(1);

async function createClientService(payload) {
  const { error, value } = createClientSchema.validate(payload, { abortEarly: false });
  if (error) {
    const validationError = new Error('Validation error');
    validationError.statusCode = 400;
    validationError.details = error.details.map(d => d.message);
    throw validationError;
  }

  return createClient(value);
}

async function listClientsService() {
  return findAllClients();
}

async function getClientByIdService(id) {
  const client = await findClientById(id);
  if (!client) {
    const notFoundError = new Error('Client not found');
    notFoundError.statusCode = 404;
    throw notFoundError;
  }
  return client;
}

async function updateClientPutService(id, payload) {
  const { error, value } = updateClientPutSchema.validate(payload, { abortEarly: false });
  if (error) {
    const validationError = new Error('Validation error');
    validationError.statusCode = 400;
    validationError.details = error.details.map(d => d.message);
    throw validationError;
  }

  const updated = await updateClientById(id, value, { overwrite: true });
  if (!updated) {
    const notFoundError = new Error('Client not found');
    notFoundError.statusCode = 404;
    throw notFoundError;
  }
  return updated;
}

async function updateClientPatchService(id, payload) {
  const { error, value } = updateClientPatchSchema.validate(payload, { abortEarly: false });
  if (error) {
    const validationError = new Error('Validation error');
    validationError.statusCode = 400;
    validationError.details = error.details.map(d => d.message);
    throw validationError;
  }

  const updated = await updateClientById(id, value);
  if (!updated) {
    const notFoundError = new Error('Client not found');
    notFoundError.statusCode = 404;
    throw notFoundError;
  }
  return updated;
}

async function deleteClientService(id) {
  const deleted = await deleteClientById(id);
  if (!deleted) {
    const notFoundError = new Error('Client not found');
    notFoundError.statusCode = 404;
    throw notFoundError;
  }
  return deleted;
}

module.exports = {
  createClientService,
  listClientsService,
  getClientByIdService,
  updateClientPutService,
  updateClientPatchService,
  deleteClientService
};

