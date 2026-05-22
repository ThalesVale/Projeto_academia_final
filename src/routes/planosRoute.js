// routes/planos.js

import express from 'express';
import planosController from '../controllers/planosController.js';
import verificarToken from '../config/middleware/auth.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Planos
 *   description: Gerenciamento de planos da academia
 */

/**
 * @swagger
 * /planos:
 *   get:
 *     summary: Lista todos os planos
 *     tags: [Planos]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de planos retornada com sucesso
 */
router.get('/', verificarToken, planosController.listar);

/**
 * @swagger
 * /planos:
 *   post:
 *     summary: Cria um novo plano
 *     tags: [Planos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nome, valor, duracao_meses]
 *             properties:
 *               nome:
 *                 type: string
 *                 example: Plano Básico
 *               descricao:
 *                 type: string
 *                 example: Acesso à musculação
 *               valor:
 *                 type: number
 *                 example: 89.90
 *               duracao_meses:
 *                 type: integer
 *                 example: 1
 *               ativo:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       201:
 *         description: Plano criado com sucesso
 *       400:
 *         description: Campos obrigatórios faltando
 */
router.post('/', verificarToken, planosController.criar);

/**
 * @swagger
 * /planos/{id}:
 *   put:
 *     summary: Atualiza um plano existente
 *     tags: [Planos]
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
 *               valor:
 *                 type: number
 *               duracao_meses:
 *                 type: integer
 *               ativo:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Plano atualizado
 *       404:
 *         description: Plano não encontrado
 */
router.put('/:id', verificarToken, planosController.atualizar);

/**
 * @swagger
 * /planos/{id}:
 *   delete:
 *     summary: Remove um plano
 *     tags: [Planos]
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
 *         description: Plano removido
 *       404:
 *         description: Plano não encontrado
 */
router.delete('/:id', verificarToken, planosController.deletar);

export default router;
