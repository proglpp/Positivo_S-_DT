const {
  createClientService,
  listClientsService,
  getClientByIdService,
  updateClientPutService,
  updateClientPatchService,
  deleteClientService
} = require('../services/client.service');

jest.mock('../repositories/client.repository', () => ({
  createClient: jest.fn(async (data) => ({ _id: 'mock-id', ...data })),
  findAllClients: jest.fn(async () => [
    { _id: '1', name: 'João', email: 'joao@example.com', document: '111' }
  ]),
  findClientById: jest.fn(async (id) => (id === '1'
    ? { _id: '1', name: 'João', email: 'joao@example.com', document: '111' }
    : null)),
  updateClientById: jest.fn(async (id, data) => (id === '1'
    ? { _id: '1', ...data }
    : null)),
  deleteClientById: jest.fn(async (id) => (id === '1'
    ? { _id: '1' }
    : null))
}));

describe('Client Service', () => {
  describe('createClientService', () => {
    it('deve criar cliente com dados válidos', async () => {
      const payload = {
        name: 'João',
        email: 'joao@example.com',
        document: '12345678900'
      };

      const result = await createClientService(payload);

      expect(result).toHaveProperty('_id', 'mock-id');
      expect(result.name).toBe(payload.name);
      expect(result.email).toBe(payload.email);
      expect(result.document).toBe(payload.document);
    });

    it('deve lançar erro de validação para dados inválidos', async () => {
      const payload = {
        name: '',
        email: 'email-invalido',
        document: ''
      };

      await expect(createClientService(payload)).rejects.toMatchObject({
        statusCode: 400
      });
    });
  });

  describe('listClientsService', () => {
    it('deve retornar lista de clientes', async () => {
      const result = await listClientsService();
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBeGreaterThan(0);
    });
  });

  describe('getClientByIdService', () => {
    it('deve retornar cliente existente', async () => {
      const result = await getClientByIdService('1');
      expect(result).toHaveProperty('_id', '1');
    });

    it('deve lançar erro 404 para cliente inexistente', async () => {
      await expect(getClientByIdService('nao-existe')).rejects.toMatchObject({
        statusCode: 404
      });
    });
  });

  describe('updateClientPutService', () => {
    it('deve atualizar cliente com PUT', async () => {
      const payload = {
        name: 'Novo Nome',
        email: 'novo@example.com',
        document: '999'
      };

      const result = await updateClientPutService('1', payload);
      expect(result).toMatchObject(payload);
    });

    it('deve lançar erro de validação para PUT inválido', async () => {
      const payload = {
        name: '',
        email: 'email-invalido',
        document: ''
      };

      await expect(updateClientPutService('1', payload)).rejects.toMatchObject({
        statusCode: 400
      });
    });

    it('deve lançar erro 404 para cliente inexistente no PUT', async () => {
      const payload = {
        name: 'Nome',
        email: 'nome@example.com',
        document: '111'
      };

      await expect(updateClientPutService('nao-existe', payload)).rejects.toMatchObject({
        statusCode: 404
      });
    });
  });

  describe('updateClientPatchService', () => {
    it('deve atualizar cliente parcialmente com PATCH', async () => {
      const payload = { name: 'Parcial' };
      const result = await updateClientPatchService('1', payload);
      expect(result).toHaveProperty('name', 'Parcial');
    });

    it('deve lançar erro de validação quando PATCH está vazio', async () => {
      await expect(updateClientPatchService('1', {})).rejects.toMatchObject({
        statusCode: 400
      });
    });

    it('deve lançar erro 404 para cliente inexistente no PATCH', async () => {
      const payload = { name: 'Outro' };
      await expect(updateClientPatchService('nao-existe', payload)).rejects.toMatchObject({
        statusCode: 404
      });
    });
  });

  describe('deleteClientService', () => {
    it('deve deletar cliente existente', async () => {
      const result = await deleteClientService('1');
      expect(result).toHaveProperty('_id', '1');
    });

    it('deve lançar erro 404 ao deletar cliente inexistente', async () => {
      await expect(deleteClientService('nao-existe')).rejects.toMatchObject({
        statusCode: 404
      });
    });
  });
});

