const express = require('express');
const {
  createClientHandler,
  listClientsHandler,
  getClientByIdHandler,
  updateClientPutHandler,
  updateClientPatchHandler,
  deleteClientHandler
} = require('../controllers/client.controller');

const router = express.Router();

/**
 * @openapi
 * /clients:
 *   post:
 *     summary: Cria um novo cliente
 *     tags:
 *       - Clients
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ClientInput'
 *     responses:
 *       201:
 *         description: Cliente criado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Client'
 *       400:
 *         description: Erro de validação
 */
router.post('/clients', createClientHandler);

/**
 * @openapi
 * /clients:
 *   get:
 *     summary: Lista todos os clientes
 *     tags:
 *       - Clients
 *     responses:
 *       200:
 *         description: Lista de clientes
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Client'
 */
router.get('/clients', listClientsHandler);

/**
 * @openapi
 * /clients/{id}:
 *   get:
 *     summary: Busca um cliente pelo ID
 *     tags:
 *       - Clients
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Cliente encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Client'
 *       404:
 *         description: Cliente não encontrado
 */
router.get('/clients/:id', getClientByIdHandler);

/**
 * @openapi
 * /clients/{id}:
 *   put:
 *     summary: Atualiza completamente um cliente
 *     tags:
 *       - Clients
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ClientInput'
 *     responses:
 *       200:
 *         description: Cliente atualizado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Client'
 *       400:
 *         description: Erro de validação
 *       404:
 *         description: Cliente não encontrado
 */
router.put('/clients/:id', updateClientPutHandler);

/**
 * @openapi
 * /clients/{id}:
 *   patch:
 *     summary: Atualiza parcialmente um cliente
 *     tags:
 *       - Clients
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ClientPatchInput'
 *     responses:
 *       200:
 *         description: Cliente atualizado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Client'
 *       400:
 *         description: Erro de validação
 *       404:
 *         description: Cliente não encontrado
 */
router.patch('/clients/:id', updateClientPatchHandler);

/**
 * @openapi
 * /clients/{id}:
 *   delete:
 *     summary: Remove um cliente
 *     tags:
 *       - Clients
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Cliente removido
 *       404:
 *         description: Cliente não encontrado
 */
router.delete('/clients/:id', deleteClientHandler);

module.exports = router;

