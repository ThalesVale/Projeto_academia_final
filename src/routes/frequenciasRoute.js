// routes/frequencias.js

import express from 'express';
import frequenciasController from '../controllers/frequenciasController.js';
import verificarToken from '../config/middleware/auth.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Frequências
 *   description: Controle de presença dos alunos
 */

/**
 * @swagger
 * /frequencias:
 *   get:
 *     summary: Lista todas as frequências (com nome do aluno via INNER JOIN)
 *     tags: [Frequências]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de frequências
 */
router.get('/', verificarToken, frequenciasController.listar);

/**
 * @swagger
 * /frequencias:
 *   post:
 *     summary: Registra presença de um aluno
 *     tags: [Frequências]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [aluno_id, data_frequencia]
 *             properties:
 *               aluno_id:
 *                 type: integer
 *                 example: 1
 *               data_frequencia:
 *                 type: string
 *                 format: date
 *                 example: "2024-01-20"
 *               presente:
 *                 type: boolean
 *                 example: true
 *               observacao:
 *                 type: string
 *                 example: Chegou atrasado
 *     responses:
 *       201:
 *         description: Frequência registrada
 *       400:
 *         description: Campos obrigatórios faltando
 */
router.post('/', verificarToken, frequenciasController.criar);

/**
 * @swagger
 * /frequencias/{id}:
 *   put:
 *     summary: Atualiza um registro de frequência
 *     tags: [Frequências]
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
 *               aluno_id:
 *                 type: integer
 *               data_frequencia:
 *                 type: string
 *               presente:
 *                 type: boolean
 *               observacao:
 *                 type: string
 *     responses:
 *       200:
 *         description: Frequência atualizada
 */
router.put('/:id', verificarToken, frequenciasController.atualizar);

/**
 * @swagger
 * /frequencias/{id}:
 *   delete:
 *     summary: Remove um registro de frequência
 *     tags: [Frequências]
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
 *         description: Frequência removida
 */
router.delete('/:id', verificarToken, frequenciasController.deletar);

export default router;
