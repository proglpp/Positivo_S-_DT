const request = require('supertest');

jest.mock('../services/client.service', () => ({
  createClientService: jest.fn(),
  listClientsService: jest.fn(),
  getClientByIdService: jest.fn(),
  updateClientPutService: jest.fn(),
  updateClientPatchService: jest.fn(),
  deleteClientService: jest.fn()
}));

const app = require('../app');
const clientService = require('../services/client.service');

describe('Client Routes (HTTP)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('POST /clients deve retornar 201 em caso de sucesso', async () => {
    const payload = {
      name: 'João',
      email: 'joao@example.com',
      document: '123'
    };

    clientService.createClientService.mockResolvedValue({
      _id: '1',
      ...payload
    });

    const response = await request(app)
      .post('/clients')
      .send(payload)
      .expect(201);

    expect(clientService.createClientService).toHaveBeenCalledWith(payload);
    expect(response.body).toMatchObject(payload);
  });

  it('POST /clients deve retornar 400 quando serviço lança erro de validação', async () => {
    const payload = {
      name: '',
      email: 'email-invalido',
      document: ''
    };

    const validationError = new Error('Validation error');
    validationError.statusCode = 400;
    validationError.details = ['Erro 1', 'Erro 2'];

    clientService.createClientService.mockRejectedValue(validationError);

    const response = await request(app)
      .post('/clients')
      .send(payload)
      .expect(400);

    expect(response.body).toHaveProperty('message', 'Validation error');
    expect(response.body).toHaveProperty('details');
  });

  it('GET /clients deve retornar lista de clientes', async () => {
    const clients = [
      { _id: '1', name: 'João', email: 'joao@example.com', document: '123' }
    ];

    clientService.listClientsService.mockResolvedValue(clients);

    const response = await request(app)
      .get('/clients')
      .expect(200);

    expect(clientService.listClientsService).toHaveBeenCalled();
    expect(response.body).toEqual(clients);
  });

  it('GET /clients/:id deve retornar cliente quando encontrado', async () => {
    const client = { _id: '1', name: 'João', email: 'joao@example.com', document: '123' };
    clientService.getClientByIdService.mockResolvedValue(client);

    const response = await request(app)
      .get('/clients/1')
      .expect(200);

    expect(clientService.getClientByIdService).toHaveBeenCalledWith('1');
    expect(response.body).toEqual(client);
  });

  it('GET /clients/:id deve retornar 404 quando serviço lança not found', async () => {
    const notFoundError = new Error('Client not found');
    notFoundError.statusCode = 404;
    clientService.getClientByIdService.mockRejectedValue(notFoundError);

    const response = await request(app)
      .get('/clients/nao-existe')
      .expect(404);

    expect(response.body).toHaveProperty('message', 'Client not found');
  });

  it('DELETE /clients/:id deve retornar 204 em caso de sucesso', async () => {
    clientService.deleteClientService.mockResolvedValue({ _id: '1' });

    await request(app)
      .delete('/clients/1')
      .expect(204);

    expect(clientService.deleteClientService).toHaveBeenCalledWith('1');
  });
});

