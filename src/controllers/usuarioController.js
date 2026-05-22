import bcrypt from 'bcryptjs';
import usuariosModel from '../models/usuarioModel.js';

async function listar(req, res) {

  try {

    const usuarios = await usuariosModel.listarTodos();

    return res.json(usuarios);

  } catch (err) {

    return res.status(500).json({
      erro: 'Erro ao listar usuários.',
      detalhe: err.message
    });
  }
}

async function criar(req, res) {

  const {
    nome,
    email,
    senha,
    perfil
  } = req.body;

  if (!nome || !email || !senha) {
    return res.status(400).json({
      erro: 'Nome, email e senha são obrigatórios.'
    });
  }

  try {

    const emailExiste = await usuariosModel.buscarPorEmail(email);

    if (emailExiste) {
      return res.status(409).json({
        erro: 'E-mail já cadastrado.'
      });
    }

    const senhaHash = await bcrypt.hash(senha, 10);

    const id = await usuariosModel.criar(
      nome,
      email,
      senhaHash,
      perfil || 'admin'
    );

    return res.status(201).json({
      mensagem: 'Usuário criado com sucesso!',
      id
    });

  } catch (err) {

    return res.status(500).json({
      erro: 'Erro ao criar usuário.',
      detalhe: err.message
    });
  }
}

async function atualizar(req, res) {

  const { id } = req.params;

  const {
    nome,
    email,
    perfil
  } = req.body;

  if (!nome || !email) {
    return res.status(400).json({
      erro: 'Nome e email são obrigatórios.'
    });
  }

  try {

    const afetados = await usuariosModel.atualizar(
      id,
      nome,
      email,
      perfil || 'admin'
    );

    if (afetados === 0) {
      return res.status(404).json({
        erro: 'Usuário não encontrado.'
      });
    }

    return res.json({
      mensagem: 'Usuário atualizado com sucesso!'
    });

  } catch (err) {

    return res.status(500).json({
      erro: 'Erro ao atualizar usuário.',
      detalhe: err.message
    });
  }
}

async function deletar(req, res) {

  const { id } = req.params;

  try {

    const afetados = await usuariosModel.deletar(id);

    if (afetados === 0) {
      return res.status(404).json({
        erro: 'Usuário não encontrado.'
      });
    }

    return res.json({
      mensagem: 'Usuário removido com sucesso!'
    });

  } catch (err) {

    return res.status(500).json({
      erro: 'Erro ao remover usuário.',
      detalhe: err.message
    });
  }
}

export default {
  listar,
  criar,
  atualizar,
  deletar
};