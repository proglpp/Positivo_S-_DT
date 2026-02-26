const openapiSpecification = require('../config/swagger');

describe('Swagger Config', () => {
  it('deve ter versão OpenAPI 3.0.0', () => {
    expect(openapiSpecification.openapi).toBe('3.0.0');
  });

  it('deve conter informações básicas da API', () => {
    expect(openapiSpecification.info).toMatchObject({
      title: 'Clientes API - Desafio Técnico Positivo S+',
      version: '1.0.0'
    });
  });

  it('deve definir o servidor local', () => {
    expect(openapiSpecification.servers).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ url: 'http://localhost:3000' })
      ])
    );
  });

  it('deve conter schemas de Client no componente', () => {
    const schemas = openapiSpecification.components && openapiSpecification.components.schemas;
    expect(schemas).toBeDefined();
    expect(schemas).toHaveProperty('ClientInput');
    expect(schemas).toHaveProperty('ClientPatchInput');
    expect(schemas).toHaveProperty('Client');
  });
});

