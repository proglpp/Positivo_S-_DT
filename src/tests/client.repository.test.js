jest.mock('../models/client.model', () => ({
  create: jest.fn(async (data) => ({ toObject: () => ({ _id: '1', ...data }) })),
  find: jest.fn(() => ({
    lean: jest.fn(async () => ([
      { _id: '1', name: 'João', email: 'joao@example.com', document: '123' }
    ]))
  })),
  findById: jest.fn(() => ({
    lean: jest.fn(async () => ({ _id: '1', name: 'João', email: 'joao@example.com', document: '123' }))
  })),
  findByIdAndUpdate: jest.fn(() => ({
    lean: jest.fn(async () => ({ _id: '1', name: 'Atualizado', email: 'a@a.com', document: '999' }))
  })),
  findByIdAndDelete: jest.fn(() => ({
    lean: jest.fn(async () => ({ _id: '1' }))
  }))
}));

const Client = require('../models/client.model');
const {
  createClient,
  findAllClients,
  findClientById,
  updateClientById,
  deleteClientById
} = require('../repositories/client.repository');

describe('Client Repository', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('createClient deve chamar Client.create e retornar objeto plano', async () => {
    const data = { name: 'Teste', email: 'teste@example.com', document: '123' };

    const result = await createClient(data);

    expect(Client.create).toHaveBeenCalledWith(data);
    expect(result).toMatchObject({ _id: '1', ...data });
  });

  it('findAllClients deve chamar find().lean()', async () => {
    const result = await findAllClients();
    expect(Client.find).toHaveBeenCalled();
    expect(Array.isArray(result)).toBe(true);
    expect(result[0]).toHaveProperty('_id', '1');
  });

  it('findClientById deve chamar findById().lean()', async () => {
    const result = await findClientById('1');
    expect(Client.findById).toHaveBeenCalledWith('1');
    expect(result).toHaveProperty('_id', '1');
  });

  it('updateClientById deve chamar findByIdAndUpdate().lean() com opções', async () => {
    const data = { name: 'Atualizado' };
    const result = await updateClientById('1', data, { overwrite: true });

    expect(Client.findByIdAndUpdate).toHaveBeenCalledWith(
      '1',
      data,
      expect.objectContaining({ overwrite: true, new: true })
    );
    expect(result).toHaveProperty('name', 'Atualizado');
  });

  it('deleteClientById deve chamar findByIdAndDelete().lean()', async () => {
    const result = await deleteClientById('1');
    expect(Client.findByIdAndDelete).toHaveBeenCalledWith('1');
    expect(result).toHaveProperty('_id', '1');
  });
});

