// routes/treinos.js

import express from 'express';
import treinosController from '../controllers/treinosController.js';
import verificarToken from '../config/middleware/auth.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Treinos
 *   description: Gerenciamento de treinos dos alunos
 */

/**
 * @swagger
 * /treinos:
 *   get:
 *     summary: Lista todos os treinos (com nome do aluno e instrutor via INNER JOIN)
 *     tags: [Treinos]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de treinos
 */
router.get('/', verificarToken, treinosController.listar);

/**
 * @swagger
 * /treinos:
 *   post:
 *     summary: Cria um novo treino para um aluno
 *     tags: [Treinos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [aluno_id, instrutor_id, nome_treino]
 *             properties:
 *               aluno_id:
 *                 type: integer
 *                 example: 1
 *               instrutor_id:
 *                 type: integer
 *                 example: 1
 *               nome_treino:
 *                 type: string
 *                 example: Treino A - Peito e Tríceps
 *               descricao:
 *                 type: string
 *                 example: Supino, crucifixo, tríceps corda
 *               data_inicio:
 *                 type: string
 *                 format: date
 *                 example: "2024-01-15"
 *               data_fim:
 *                 type: string
 *                 format: date
 *                 example: "2024-03-15"
 *     responses:
 *       201:
 *         description: Treino criado
 *       400:
 *         description: Campos obrigatórios faltando
 */
router.post('/', verificarToken, treinosController.criar);

/**
 * @swagger
 * /treinos/{id}:
 *   put:
 *     summary: Atualiza um treino
 *     tags: [Treinos]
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
 *               instrutor_id:
 *                 type: integer
 *               nome_treino:
 *                 type: string
 *               descricao:
 *                 type: string
 *     responses:
 *       200:
 *         description: Treino atualizado
 */
router.put('/:id', verificarToken, treinosController.atualizar);

/**
 * @swagger
 * /treinos/{id}:
 *   delete:
 *     summary: Remove um treino
 *     tags: [Treinos]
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
 *         description: Treino removido
 */
router.delete('/:id', verificarToken, treinosController.deletar);

export default router;
