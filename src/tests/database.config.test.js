jest.mock('mongoose', () => ({
  connect: jest.fn()
}));

jest.mock('../utils/logger', () => ({
  info: jest.fn(),
  error: jest.fn()
}));

const mongoose = require('mongoose');
const logger = require('../utils/logger');
const { connectDatabase } = require('../config/database');

describe('Database Config - connectDatabase', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('deve conectar ao MongoDB e logar sucesso', async () => {
    mongoose.connect.mockResolvedValue({});

    await connectDatabase('mongodb://localhost:27017/test_db');

    expect(mongoose.connect).toHaveBeenCalledWith(
      'mongodb://localhost:27017/test_db',
      expect.objectContaining({ autoIndex: true })
    );
    expect(logger.info).toHaveBeenCalled();
  });

  it('deve logar erro e relançar exceção em caso de falha', async () => {
    const error = new Error('Falha');
    mongoose.connect.mockRejectedValue(error);

    await expect(connectDatabase('mongodb://localhost:27017/test_db'))
      .rejects.toThrow('Falha');

    expect(logger.error).toHaveBeenCalledWith(
      expect.objectContaining({
        message: 'Erro ao conectar ao MongoDB',
        error: 'Falha'
      })
    );
  });
});

