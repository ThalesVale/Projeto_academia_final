// routes/alunos.js

import express from 'express';
import alunosController from '../controllers/alunosController.js';
import verificarToken from '../config/middleware/auth.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Alunos
 *   description: Gerenciamento de alunos da academia
 */

/**
 * @swagger
 * /alunos:
 *   get:
 *     summary: Lista todos os alunos (com nome do plano via LEFT JOIN)
 *     tags: [Alunos]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de alunos com informações do plano
 */
router.get('/', verificarToken, alunosController.listar);

/**
 * @swagger
 * /alunos:
 *   post:
 *     summary: Cadastra um novo aluno
 *     tags: [Alunos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nome, cpf]
 *             properties:
 *               nome:
 *                 type: string
 *                 example: Maria Oliveira
 *               cpf:
 *                 type: string
 *                 example: "123.456.789-00"
 *               telefone:
 *                 type: string
 *                 example: "(11) 98888-7777"
 *               email:
 *                 type: string
 *                 example: maria@email.com
 *               data_nascimento:
 *                 type: string
 *                 format: date
 *                 example: "1995-04-20"
 *               plano_id:
 *                 type: integer
 *                 example: 1
 *               status:
 *                 type: string
 *                 example: ativo
 *     responses:
 *       201:
 *         description: Aluno cadastrado com sucesso
 *       400:
 *         description: Nome ou CPF faltando
 *       409:
 *         description: CPF já cadastrado
 */
router.post('/', verificarToken, alunosController.criar);

/**
 * @swagger
 * /alunos/{id}:
 *   put:
 *     summary: Atualiza dados de um aluno
 *     tags: [Alunos]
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
 *               cpf:
 *                 type: string
 *               plano_id:
 *                 type: integer
 *               status:
 *                 type: string
 *     responses:
 *       200:
 *         description: Aluno atualizado
 *       404:
 *         description: Aluno não encontrado
 */
router.put('/:id', verificarToken, alunosController.atualizar);

/**
 * @swagger
 * /alunos/{id}:
 *   delete:
 *     summary: Remove um aluno
 *     tags: [Alunos]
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
 *         description: Aluno removido
 *       404:
 *         description: Aluno não encontrado
 */
router.delete('/:id', verificarToken, alunosController.deletar);

export default router;
