import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

import authModel from '../models/authModel.js';

dotenv.config();

async function registrar(req, res) {
  const { nome, email, senha, perfil } = req.body;

  if (!nome || !email || !senha) {
    return res.status(400).json({
      erro: 'Nome, email e senha são obrigatórios.'
    });
  }

  try {

    const usuarioExistente = await authModel.buscarPorEmail(email);

    if (usuarioExistente) {
      return res.status(409).json({
        erro: 'E-mail já cadastrado.'
      });
    }

    const senhaHash = await bcrypt.hash(senha, 10);

    const id = await authModel.criarUsuario(
      nome,
      email,
      senhaHash,
      perfil || 'admin'
    );

    return res.status(201).json({
      mensagem: 'Usuário registrado com sucesso!',
      id
    });

  } catch (err) {

    return res.status(500).json({
      erro: 'Erro interno ao registrar usuário.',
      detalhe: err.message
    });
  }
}

async function login(req, res) {
  const { email, senha } = req.body;

  if (!email || !senha) {
    return res.status(400).json({
      erro: 'Email e senha são obrigatórios.'
    });
  }

  try {

    const usuario = await authModel.buscarPorEmail(email);

    if (!usuario) {
      return res.status(401).json({
        erro: 'Email ou senha incorretos.'
      });
    }

    const senhaCorreta = await bcrypt.compare(
      senha,
      usuario.senha
    );

    if (!senhaCorreta) {
      return res.status(401).json({
        erro: 'Email ou senha incorretos.'
      });
    }

    const token = jwt.sign(
      {
        id: usuario.id,
        email: usuario.email,
        perfil: usuario.perfil
      },
      process.env.JWT_SECRET,
      {
        expiresIn: '8h'
      }
    );

    return res.json({
      mensagem: 'Login realizado com sucesso!',
      token,
      usuario: {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
        perfil: usuario.perfil
      }
    });

  } catch (err) {

    return res.status(500).json({
      erro: 'Erro interno ao fazer login.',
      detalhe: err.message
    });
  }
}

export default {
  registrar,
  login
};