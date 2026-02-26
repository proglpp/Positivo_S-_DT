const Client = require('../models/client.model');

async function createClient(data) {
  const client = await Client.create(data);
  return client.toObject();
}

async function findAllClients() {
  return Client.find().lean();
}

async function findClientById(id) {
  return Client.findById(id).lean();
}

async function updateClientById(id, data, options = {}) {
  const { upsert = false, overwrite = false } = options;
  return Client.findByIdAndUpdate(
    id,
    data,
    {
      new: true,
      runValidators: true,
      upsert,
      overwrite
    }
  ).lean();
}

async function deleteClientById(id) {
  return Client.findByIdAndDelete(id).lean();
}

module.exports = {
  createClient,
  findAllClients,
  findClientById,
  updateClientById,
  deleteClientById
};

