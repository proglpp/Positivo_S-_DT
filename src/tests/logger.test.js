const logger = require('../utils/logger');

describe('Logger util', () => {
  it('deve expor métodos info e error', () => {
    expect(typeof logger.info).toBe('function');
    expect(typeof logger.error).toBe('function');
  });

  it('deve permitir logar sem lançar erro', () => {
    expect(() => logger.info({ message: 'teste info' })).not.toThrow();
    expect(() => logger.error({ message: 'teste error' })).not.toThrow();
  });
});

