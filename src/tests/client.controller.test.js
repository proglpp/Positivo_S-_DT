const {
  createClientHandler,
  listClientsHandler,
  getClientByIdHandler,
  updateClientPutHandler,
  updateClientPatchHandler,
  deleteClientHandler
} = require('../controllers/client.controller');

const clientService = require('../services/client.service');

jest.mock('../services/client.service');

function createMockResponse() {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  res.send = jest.fn().mockReturnValue(res);
  return res;
}

describe('Client Controller', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('createClientHandler deve retornar 201 e cliente criado', async () => {
    const req = {
      body: { name: 'Teste', email: 'teste@example.com', document: '123' }
    };
    const res = createMockResponse();
    const next = jest.fn();

    clientService.createClientService.mockResolvedValue({
      _id: '1',
      ...req.body
    });

    await createClientHandler(req, res, next);

    expect(clientService.createClientService).toHaveBeenCalledWith(req.body);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining(req.body));
    expect(next).not.toHaveBeenCalled();
  });

  it('listClientsHandler deve retornar 200 e lista de clientes', async () => {
    const req = {};
    const res = createMockResponse();
    const next = jest.fn();

    clientService.listClientsService.mockResolvedValue([{ _id: '1' }]);

    await listClientsHandler(req, res, next);

    expect(clientService.listClientsService).toHaveBeenCalled();
    expect(res.json).toHaveBeenCalledWith([{ _id: '1' }]);
    expect(next).not.toHaveBeenCalled();
  });

  it('getClientByIdHandler deve retornar cliente', async () => {
    const req = { params: { id: '1' } };
    const res = createMockResponse();
    const next = jest.fn();

    clientService.getClientByIdService.mockResolvedValue({ _id: '1' });

    await getClientByIdHandler(req, res, next);

    expect(clientService.getClientByIdService).toHaveBeenCalledWith('1');
    expect(res.json).toHaveBeenCalledWith({ _id: '1' });
    expect(next).not.toHaveBeenCalled();
  });

  it('updateClientPutHandler deve retornar cliente atualizado', async () => {
    const req = {
      params: { id: '1' },
      body: { name: 'Atualizado', email: 'a@a.com', document: '111' }
    };
    const res = createMockResponse();
    const next = jest.fn();

    clientService.updateClientPutService.mockResolvedValue({
      _id: '1',
      ...req.body
    });

    await updateClientPutHandler(req, res, next);

    expect(clientService.updateClientPutService).toHaveBeenCalledWith('1', req.body);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining(req.body));
    expect(next).not.toHaveBeenCalled();
  });

  it('updateClientPatchHandler deve retornar cliente atualizado parcialmente', async () => {
    const req = {
      params: { id: '1' },
      body: { name: 'Parcial' }
    };
    const res = createMockResponse();
    const next = jest.fn();

    clientService.updateClientPatchService.mockResolvedValue({
      _id: '1',
      ...req.body
    });

    await updateClientPatchHandler(req, res, next);

    expect(clientService.updateClientPatchService).toHaveBeenCalledWith('1', req.body);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining(req.body));
    expect(next).not.toHaveBeenCalled();
  });

  it('deleteClientHandler deve retornar 204', async () => {
    const req = { params: { id: '1' } };
    const res = createMockResponse();
    const next = jest.fn();

    clientService.deleteClientService.mockResolvedValue({ _id: '1' });

    await deleteClientHandler(req, res, next);

    expect(clientService.deleteClientService).toHaveBeenCalledWith('1');
    expect(res.status).toHaveBeenCalledWith(204);
    expect(res.send).toHaveBeenCalled();
    expect(next).not.toHaveBeenCalled();
  });

  it('deve chamar next em caso de erro no createClientHandler', async () => {
    const req = { body: {} };
    const res = createMockResponse();
    const next = jest.fn();
    const error = new Error('Erro');

    clientService.createClientService.mockRejectedValue(error);

    await createClientHandler(req, res, next);

    expect(next).toHaveBeenCalledWith(error);
  });
});

