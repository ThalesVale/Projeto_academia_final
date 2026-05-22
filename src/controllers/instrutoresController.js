import instrutoresModel from '../models/instrutoresModel.js';

async function listar(req, res) {

  try {

    const instrutores = await instrutoresModel.listarTodos();

    return res.json(instrutores);

  } catch (err) {

    return res.status(500).json({
      erro: 'Erro ao listar instrutores.',
      detalhe: err.message
    });
  }
}

async function criar(req, res) {

  const {
    nome,
    especialidade,
    telefone,
    email
  } = req.body;

  if (!nome) {
    return res.status(400).json({
      erro: 'O nome do instrutor é obrigatório.'
    });
  }

  try {

    const id = await instrutoresModel.criar(
      nome,
      especialidade,
      telefone,
      email
    );

    return res.status(201).json({
      mensagem: 'Instrutor cadastrado com sucesso!',
      id
    });

  } catch (err) {

    return res.status(500).json({
      erro: 'Erro ao cadastrar instrutor.',
      detalhe: err.message
    });
  }
}

async function atualizar(req, res) {

  const { id } = req.params;

  const {
    nome,
    especialidade,
    telefone,
    email
  } = req.body;

  if (!nome) {
    return res.status(400).json({
      erro: 'O nome do instrutor é obrigatório.'
    });
  }

  try {

    const afetados = await instrutoresModel.atualizar(
      id,
      nome,
      especialidade,
      telefone,
      email
    );

    if (afetados === 0) {
      return res.status(404).json({
        erro: 'Instrutor não encontrado.'
      });
    }

    return res.json({
      mensagem: 'Instrutor atualizado com sucesso!'
    });

  } catch (err) {

    return res.status(500).json({
      erro: 'Erro ao atualizar instrutor.',
      detalhe: err.message
    });
  }
}

async function deletar(req, res) {

  const { id } = req.params;

  try {

    const afetados = await instrutoresModel.deletar(id);

    if (afetados === 0) {
      return res.status(404).json({
        erro: 'Instrutor não encontrado.'
      });
    }

    return res.json({
      mensagem: 'Instrutor removido com sucesso!'
    });

  } catch (err) {

    return res.status(500).json({
      erro: 'Erro ao remover instrutor.',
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