const swaggerJsdoc = require('swagger-jsdoc');

const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Clientes API - Desafio Técnico Positivo S+',
    version: '1.0.0',
    description: 'API RESTful para gerenciamento de clientes'
  },
  servers: [
    {
      url: 'http://localhost:3000',
      description: 'Servidor local'
    }
  ],
  components: {
    schemas: {
      ClientInput: {
        type: 'object',
        required: ['name', 'email', 'document'],
        properties: {
          name: {
            type: 'string',
            example: 'João da Silva'
          },
          email: {
            type: 'string',
            format: 'email',
            example: 'joao.silva@example.com'
          },
          document: {
            type: 'string',
            example: '12345678900'
          }
        }
      },
      ClientPatchInput: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            example: 'João da Silva'
          },
          email: {
            type: 'string',
            format: 'email',
            example: 'joao.silva@example.com'
          },
          document: {
            type: 'string',
            example: '12345678900'
          }
        }
      },
      Client: {
        allOf: [
          {
            $ref: '#/components/schemas/ClientInput'
          },
          {
            type: 'object',
            properties: {
              _id: {
                type: 'string',
                example: '665f1f6e2c7e4c0012345678'
              },
              created_at: {
                type: 'string',
                format: 'date-time'
              },
              updated_at: {
                type: 'string',
                format: 'date-time'
              }
            }
          }
        ]
      }
    }
  }
};

const options = {
  swaggerDefinition,
  apis: ['src/routes/*.js']
};

const openapiSpecification = swaggerJsdoc(options);

module.exports = openapiSpecification;

