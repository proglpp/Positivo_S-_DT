## Clientes API - Desafio Técnico Positivo S+ feito por Lucas Pereira Paiva

API RESTful para gerenciamento de clientes, desenvolvida em **Node.js**, **Express** e **MongoDB**, com documentação automática via **Swagger/OpenAPI** e suporte a Docker.

---

### Como rodar o projeto

#### Pré‑requisitos

- Node.js instalado (v18+ ou superior)
- MongoDB rodando localmente 

#### 1. Clonar/baixar o projeto

Se ainda não tiver clonado:

```bash
git clone https://github.com/proglpp/Positivo_S-_DT.git
cd Positivo_S-_DT/cliente-api
```

Se já estiver na pasta do projeto:

```bash
cd cliente-api
```

#### 2. Criar o arquivo `.env`

Crie um arquivo `.env` na raiz de `cliente-api` com:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/clientes_db
```

> Ajuste o `MONGO_URI` se o seu Mongo estiver em outro host/porta.

#### 3. Instalar dependências

```bash
npm install
```

#### 4. Rodar em modo desenvolvimento

```bash
npm run dev
```

A API ficará disponível em:

- API base: `http://localhost:3000`
- Swagger UI: `http://localhost:3000/api-docs`

#### 5. Rodar em modo produção (sem nodemon)

```bash
npm start
```

#### 6. Rodar testes

Para executar **toda a suíte de testes** (unitários e de integração):

```bash
npm test
```

O Jest está configurado para buscar arquivos `*.test.js` dentro de `src/tests`.

##### O que cada arquivo de teste cobre

- **`src/tests/client.service.test.js`**  
  - Testa a **camada de serviço** (`client.service.js`) com o repositório mockado.
  - Casos cobertos:
    - Criação de cliente com dados válidos (`createClientService`) retornando objeto com `_id`.
    - Erros de validação (status `400`) quando name/email/document são inválidos.
    - Listagem de clientes (`listClientsService`) retornando array.
    - Busca de cliente existente por ID (`getClientByIdService`).
    - Erro `404` quando o cliente não existe.
    - Atualização completa com PUT (`updateClientPutService`) em cenário de sucesso.
    - Erros de validação no PUT (status `400`).
    - Erro `404` no PUT quando o cliente não existe.
    - Atualização parcial com PATCH (`updateClientPatchService`) em cenário de sucesso.
    - Erro de validação quando o PATCH está vazio (status `400`).
    - Erro `404` no PATCH quando o cliente não existe.
    - Remoção de cliente (`deleteClientService`) em cenário de sucesso.
    - Erro `404` ao tentar remover cliente inexistente.

- **`src/tests/client.controller.test.js`**  
  - Testa a **camada de controller** (`client.controller.js`) com os serviços mockados.
  - Verifica:
    - `createClientHandler`: envia `201` e corpo JSON com o cliente criado, sem chamar `next` em sucesso.
    - `listClientsHandler`: retorna lista de clientes e não chama `next` em sucesso.
    - `getClientByIdHandler`: retorna o cliente correto.
    - `updateClientPutHandler`: retorna cliente atualizado para PUT.
    - `updateClientPatchHandler`: retorna cliente atualizado para PATCH.
    - `deleteClientHandler`: envia status `204` e `send()` em sucesso.
    - Que `next(error)` é chamado quando o serviço lança erro (fluxo de erro do controller).

- **`src/tests/client.routes.test.js`**  
  - Testa as **rotas HTTP** definidas em `client.routes.js`, usando o `app` real e `supertest`, com os serviços mockados.
  - Casos cobertos:
    - `POST /clients` retornando `201` e corpo com o cliente criado.
    - `POST /clients` retornando `400` quando o serviço lança erro de validação (`statusCode = 400`).
    - `GET /clients` retornando lista de clientes com `200`.
    - `GET /clients/:id` retornando cliente existente.
    - `GET /clients/:id` retornando `404` quando o serviço lança erro de “Client not found”.
    - `DELETE /clients/:id` retornando `204` em sucesso.

- **`src/tests/client.repository.test.js`**  
  - Testa a **camada de repositório** (`client.repository.js`) com o model `Client` mockado.
  - Verifica se:
    - `createClient` chama `Client.create` e retorna objeto plano com `_id`.
    - `findAllClients` chama `Client.find().lean()` e retorna array.
    - `findClientById` chama `Client.findById().lean()` com o ID correto.
    - `updateClientById` chama `Client.findByIdAndUpdate().lean()` com os parâmetros e opções (`overwrite`, `new`, `runValidators`).
    - `deleteClientById` chama `Client.findByIdAndDelete().lean()` com o ID correto.

- **`src/tests/database.config.test.js`**  
  - Testa a função `connectDatabase` de `src/config/database.js`.
  - Usa mocks de `mongoose.connect` e do `logger`.
  - Casos:
    - Conexão bem-sucedida: verifica chamada de `mongoose.connect` com `autoIndex: true` e log de sucesso (`logger.info`).
    - Falha na conexão: `mongoose.connect` rejeita e o teste verifica:
      - que a exceção é relançada,
      - que `logger.error` é chamado com mensagem `"Erro ao conectar ao MongoDB"` e detalhe do erro.

- **`src/tests/swagger.config.test.js`**  
  - Garante que a configuração de Swagger (`src/config/swagger.js`) está correta.
  - Verifica:
    - Versão OpenAPI `3.0.0`.
    - `info` com título e versão esperados.
    - Presença do servidor local `http://localhost:3000`.
    - Existência dos schemas `ClientInput`, `ClientPatchInput` e `Client` em `components.schemas`.

- **`src/tests/error-handler.test.js`**  
  - Testa o middleware de erro global (`src/middleware/error-handler.js`) usando uma aplicação Express mínima.
  - Casos:
    - Quando uma rota lança um `Error` sem `statusCode`, o middleware responde com `500` e mensagem da exceção.
    - Quando o erro possui `statusCode = 400` e `details`, o middleware responde com `400`, inclui `message` e `details`, e registra log via `logger.error`.

- **`src/tests/logger.test.js`**  
  - Testa o utilitário de logs (`src/utils/logger.js`).
  - Verifica que:
    - O objeto exportado possui métodos `info` e `error`.
    - Chamar `logger.info` e `logger.error` com um objeto de log não lança exceções (logger é seguro de usar em qualquer ponto da aplicação).

---

### Rotas principais 

As rotas estão documentadas no Swagger e implementadas em `src/routes/client.routes.js`:

- `POST /clients` – cria um cliente
- `GET /clients` – lista todos os clientes
- `GET /clients/{id}` – busca um cliente por ID
- `PUT /clients/{id}` – atualiza completamente um cliente
- `PATCH /clients/{id}` – atualiza parcialmente um cliente
- `DELETE /clients/{id}` – remove um cliente

---

### Explicação de cada pasta e arquivo

#### Raiz do projeto (`cliente-api/`)

- **`package.json`**  
  - Metadados do projeto (nome, versão, descrição).  
  - Scripts:
    - `"dev"`: roda a API com `nodemon` (`nodemon src/server.js`) para recarregar automaticamente em desenvolvimento.
    - `"start"`: roda a API com Node (`node src/server.js`) em modo produção.
    - `"test"`: executa testes com Jest usando `jest --runInBand`.
  - Dependências:
    - `express`: framework HTTP da API.
    - `mongoose`: ODM para conectar e mapear documentos no MongoDB.
    - `joi`: validação de dados de entrada (body das requisições).
    - `cors`: habilita CORS.
    - `dotenv`: carrega variáveis do arquivo `.env`.
    - `swagger-jsdoc` e `swagger-ui-express`: geração e visualização da documentação Swagger.
    - `winston`: logs estruturados em JSON.
  - DevDependencies:
    - `nodemon`: reinicia o servidor automaticamente em desenvolvimento.
    - `jest`, `supertest`: ferramentas de teste (unitário e de integração).

- **`package-lock.json`**  
  - Arquivo gerado pelo `npm` que “trava” as versões exatas das dependências instaladas.  
  - Garante que qualquer pessoa que rode `npm install` obtenha as mesmas versões de pacotes.

- **`.env`**  
  - Arquivo de configuração local (não versionado no Git).  
  - Contém variáveis sensíveis ou específicas do ambiente, por exemplo:
    - `PORT`: porta HTTP da API.
    - `MONGO_URI`: string de conexão do MongoDB.

- **`.gitignore`**  
  - Lista de arquivos/pastas que o Git deve **ignorar**, por exemplo:
    - `node_modules/`: dependências instaladas.
    - `*.log`, `logs`: arquivos de log.
    - `coverage/`: resultados de cobertura de testes.
    - `.env`: para não vazar configurações locais/senhas.

- **`node_modules/`**  
  - Pasta criada automaticamente pelo `npm install` com todas as dependências.  
  - **Não é descrita em detalhes aqui** e não é enviada para o Git.

- **`.git/`**  
  - Pasta interna do Git que guarda histórico de commits, configurações locais etc.  
  - Não faz parte do código-fonte em si, é infraestrutura de versionamento.

- **`src/`**  
  - Contém todo o código-fonte da aplicação (API em si).

---

#### Pasta `src/`

- **`src/app.js`**  
  - Cria e configura a aplicação Express.  
  - Carrega variáveis de ambiente com `dotenv`.  
  - Aplica middlewares globais:
    - `cors()` para habilitar CORS.
    - `express.json()` para interpretar JSON no corpo das requisições.
    - Middleware de log que registra método, path, query e body de cada requisição via `winston`.
  - Registra a rota de documentação Swagger:
    - `app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openapiSpecification))`.
  - Registra as rotas dos clientes (`clientRoutes`).
  - Registra o middleware global de tratamento de erros (`errorHandler`).  
  - Exporta o `app` para ser usado por `server.js`.

- **`src/server.js`**  
  - Ponto de entrada da aplicação.  
  - Carrega variáveis de ambiente (`dotenv`).  
  - Lê:
    - `PORT` (porta do servidor HTTP).
    - `MONGO_URI` (URI do MongoDB).  
  - Usa `connectDatabase` para conectar ao MongoDB antes de iniciar o servidor.  
  - Inicializa o servidor Express (`app.listen(PORT, ...)`) e registra logs de sucesso ou erro de inicialização.

---

#### Pasta `src/config/`

- **`src/config/database.js`**  
  - Responsável por conectar ao MongoDB usando `mongoose`.  
  - Função `connectDatabase(mongoUri)`:
    - Chama `mongoose.connect(mongoUri, { autoIndex: true })`.
    - Em caso de sucesso, registra um log informando que conectou ao MongoDB.
    - Em caso de erro, registra log com a mensagem de erro e relança a exceção.

- **`src/config/swagger.js`**  
  - Define o objeto de configuração do Swagger/OpenAPI.  
  - Configura:
    - `openapi`, `info` (título, versão, descrição).  
    - `servers`: URL base (`http://localhost:3000`).  
    - `components.schemas`:
      - `ClientInput`: campos obrigatórios para criar/atualizar cliente.
      - `ClientPatchInput`: campos opcionais para PATCH.
      - `Client`: composição de `ClientInput` com campos extras `_id`, `created_at`, `updated_at`.  
  - Usa `swagger-jsdoc` para gerar o `openapiSpecification` a partir desta definição e dos comentários JSDoc nas rotas (`apis: ['src/routes/*.js']`).  
  - Exporta `openapiSpecification` para ser usado em `app.js`.

---

#### Pasta `src/controllers/`

- **`src/controllers/client.controller.js`**  
  - Implementa os **controllers HTTP** das rotas de clientes.  
  - Cada função recebe `req`, `res`, `next` e delega a lógica para os serviços:
    - `createClientHandler`: chama `createClientService(req.body)` e retorna `201` com o cliente criado.
    - `listClientsHandler`: chama `listClientsService()` e retorna a lista de clientes.
    - `getClientByIdHandler`: chama `getClientByIdService(req.params.id)` e retorna o cliente.
    - `updateClientPutHandler`: chama `updateClientPutService(id, body)` e retorna o cliente atualizado (PUT).
    - `updateClientPatchHandler`: chama `updateClientPatchService(id, body)` e retorna o cliente atualizado (PATCH).
    - `deleteClientHandler`: chama `deleteClientService(id)` e retorna `204` sem corpo.  
  - Em qualquer erro, registra um log com `logger.error(...)` e repassa o erro para o middleware de erro (`next(error)`).

---

#### Pasta `src/middleware/`

- **`src/middleware/error-handler.js`**  
  - Middleware global de tratamento de erros.  
  - Assina `(err, _req, res, _next)` e é registrado por último em `app.js`.  
  - Lê `err.statusCode` (ou assume `500`) e registra um log com:
    - mensagem de erro,
    - código HTTP,
    - stack trace,
    - detalhes de validação (se houver).  
  - Devolve uma resposta JSON com:
    - `message`: mensagem.
    - `details`: array de mensagens de validação, quando existir.

---

#### Pasta `src/models/`

- **`src/models/client.model.js`**  
  - Define o **schema Mongoose** do cliente.  
  - Campos:
    - `name`: string obrigatória, com trim, entre 2 e 255 caracteres.
    - `email`: string obrigatória, única, em minúsculas, com regex de e‑mail.
    - `document`: string obrigatória, única (pode ser CPF/CNPJ ou outro identificador).  
  - Opção `timestamps`:
    - Cria automaticamente os campos `created_at` e `updated_at` no documento.  
  - Exporta o model `Client`.

---

#### Pasta `src/repositories/`

- **`src/repositories/client.repository.js`**  
  - Camada responsável por acessar diretamente o MongoDB via Mongoose.  
  - Funções:
    - `createClient(data)`: cria um novo documento `Client` e retorna o objeto (`toObject()`).
    - `findAllClients()`: retorna todos os clientes com `find().lean()`.
    - `findClientById(id)`: busca um cliente pelo ID.
    - `updateClientById(id, data, options)`: atualiza um cliente (pode ser PUT ou PATCH) usando `findByIdAndUpdate`.
    - `deleteClientById(id)`: remove um cliente pelo ID.  
  - Essa camada não conhece HTTP, apenas o banco.

---

#### Pasta `src/routes/`

- **`src/routes/client.routes.js`**  
  - Define as rotas Express para `/clients`.  
  - Usa um `Router` do Express e associa cada rota a um controller:
    - `POST /clients` → `createClientHandler`
    - `GET /clients` → `listClientsHandler`
    - `GET /clients/:id` → `getClientByIdHandler`
    - `PUT /clients/:id` → `updateClientPutHandler`
    - `PATCH /clients/:id` → `updateClientPatchHandler`
    - `DELETE /clients/:id` → `deleteClientHandler`  
  - Contém **comentários JSDoc com anotações OpenAPI** (`@openapi`) para cada rota:
    - summary, tags, parâmetros de path, corpo da requisição (`requestBody`), schemas e possíveis respostas.
  - Essas anotações são lidas pelo `swagger-jsdoc` para montar a documentação automática.

---

#### Pasta `src/services/`

- **`src/services/client.service.js`**  
  - Contém a **lógica de negócio** e validações.  
  - Usa `Joi` para validar os dados de entrada:
    - `createClientSchema`: usado no cadastro (todos os campos obrigatórios).
    - `updateClientPutSchema`: para PUT (todos os campos obrigatórios).
    - `updateClientPatchSchema`: para PATCH (todos opcionais, mas ao menos 1 campo necessário).  
  - Funções:
    - `createClientService(payload)`: valida os dados e chama `createClient` no repositório.
    - `listClientsService()`: busca todos os clientes.
    - `getClientByIdService(id)`: busca cliente e, se não encontrar, lança erro com `statusCode = 404`.
    - `updateClientPutService(id, payload)`: valida PUT, atualiza e lança `404` se não encontrar.
    - `updateClientPatchService(id, payload)`: valida PATCH, atualiza e lança `404` se não encontrar.
    - `deleteClientService(id)`: remove cliente e lança `404` se não encontrar.  
  - Em erros de validação, monta um `Error` com:
    - `statusCode = 400`
    - `details` contendo as mensagens de validação (`error.details.map(d => d.message)`).

---

#### Pasta `src/utils/`

- **`src/utils/logger.js`**  
  - Configura um logger com **Winston**.  
  - Formato:
    - `timestamp`
    - erros com stack
    - saída em JSON  
  - Transporte:
    - `Console`: imprime logs estruturados no console (útil para ver em tempo real ou em containers).  
  - Exporta o `logger` para ser usado em toda a aplicação (conexão de banco, controllers, middleware de erro, etc.).

---

### Fluxo geral da requisição

1. A requisição chega ao Express (`app.js`), passa pelo middleware de log.
2. Cai em alguma rota definida em `client.routes.js`.
3. A rota chama o controller correspondente em `client.controller.js`.
4. O controller delega o processamento para o serviço em `client.service.js`.
5. O serviço valida os dados com Joi, chama o repositório `client.repository.js`, que acessa o Mongo via modelo `client.model.js`.
6. Em caso de erro, o serviço lança uma exceção com `statusCode` apropriado.
7. O erro é capturado pelo middleware global `error-handler.js`, que registra log estruturado e devolve a resposta JSON para o cliente.

