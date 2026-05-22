import treinosModel from '../models/treinosModel.js';

async function listar(req, res) {

  try {

    const treinos = await treinosModel.listarTodos();

    return res.json(treinos);

  } catch (err) {

    return res.status(500).json({
      erro: 'Erro ao listar treinos.',
      detalhe: err.message
    });
  }
}

async function criar(req, res) {

  const {
    aluno_id,
    instrutor_id,
    nome_treino,
    descricao,
    data_inicio,
    data_fim
  } = req.body;

  if (!aluno_id || !instrutor_id || !nome_treino) {
    return res.status(400).json({
      erro: 'aluno_id, instrutor_id e nome_treino são obrigatórios.'
    });
  }

  try {

    const id = await treinosModel.criar(
      aluno_id,
      instrutor_id,
      nome_treino,
      descricao,
      data_inicio,
      data_fim
    );

    return res.status(201).json({
      mensagem: 'Treino criado com sucesso!',
      id
    });

  } catch (err) {

    return res.status(500).json({
      erro: 'Erro ao criar treino.',
      detalhe: err.message
    });
  }
}

async function atualizar(req, res) {

  const { id } = req.params;

  const {
    aluno_id,
    instrutor_id,
    nome_treino,
    descricao,
    data_inicio,
    data_fim
  } = req.body;

  if (!aluno_id || !instrutor_id || !nome_treino) {
    return res.status(400).json({
      erro: 'aluno_id, instrutor_id e nome_treino são obrigatórios.'
    });
  }

  try {

    const afetados = await treinosModel.atualizar(
      id,
      aluno_id,
      instrutor_id,
      nome_treino,
      descricao,
      data_inicio,
      data_fim
    );

    if (afetados === 0) {
      return res.status(404).json({
        erro: 'Treino não encontrado.'
      });
    }

    return res.json({
      mensagem: 'Treino atualizado com sucesso!'
    });

  } catch (err) {

    return res.status(500).json({
      erro: 'Erro ao atualizar treino.',
      detalhe: err.message
    });
  }
}

async function deletar(req, res) {

  const { id } = req.params;

  try {

    const afetados = await treinosModel.deletar(id);

    if (afetados === 0) {
      return res.status(404).json({
        erro: 'Treino não encontrado.'
      });
    }

    return res.json({
      mensagem: 'Treino removido com sucesso!'
    });

  } catch (err) {

    return res.status(500).json({
      erro: 'Erro ao remover treino.',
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