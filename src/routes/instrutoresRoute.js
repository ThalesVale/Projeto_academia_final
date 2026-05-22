// routes/instrutores.js

import express from 'express';
import instrutoresController from '../controllers/instrutoresController.js';
import verificarToken from '../config/middleware/auth.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Instrutores
 *   description: Gerenciamento de instrutores
 */

/**
 * @swagger
 * /instrutores:
 *   get:
 *     summary: Lista todos os instrutores
 *     tags: [Instrutores]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de instrutores
 */
router.get('/', verificarToken, instrutoresController.listar);

/**
 * @swagger
 * /instrutores:
 *   post:
 *     summary: Cadastra um novo instrutor
 *     tags: [Instrutores]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nome]
 *             properties:
 *               nome:
 *                 type: string
 *                 example: Carlos Musculoso
 *               especialidade:
 *                 type: string
 *                 example: Musculação
 *               telefone:
 *                 type: string
 *                 example: "(11) 99999-0000"
 *               email:
 *                 type: string
 *                 example: carlos@academia.com
 *     responses:
 *       201:
 *         description: Instrutor cadastrado com sucesso
 */
router.post('/', verificarToken, instrutoresController.criar);

/**
 * @swagger
 * /instrutores/{id}:
 *   put:
 *     summary: Atualiza um instrutor
 *     tags: [Instrutores]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nome:
 *                 type: string
 *               especialidade:
 *                 type: string
 *               telefone:
 *                 type: string
 *               email:
 *                 type: string
 *     responses:
 *       200:
 *         description: Instrutor atualizado
 */
router.put('/:id', verificarToken, instrutoresController.atualizar);

/**
 * @swagger
 * /instrutores/{id}:
 *   delete:
 *     summary: Remove um instrutor
 *     tags: [Instrutores]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Instrutor removido
 */
router.delete('/:id', verificarToken, instrutoresController.deletar);

export default router;
