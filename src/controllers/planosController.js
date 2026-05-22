import planosModel from '../models/planosModel.js';

async function listar(req, res) {

  try {

    const planos = await planosModel.listarTodos();

    return res.json(planos);

  } catch (err) {

    return res.status(500).json({
      erro: 'Erro ao listar planos.',
      detalhe: err.message
    });
  }
}

async function criar(req, res) {

  const {
    nome,
    descricao,
    valor,
    duracao_meses,
    ativo
  } = req.body;

  if (!nome || !valor || !duracao_meses) {
    return res.status(400).json({
      erro: 'Nome, valor e duração em meses são obrigatórios.'
    });
  }

  try {

    const id = await planosModel.criar(
      nome,
      descricao,
      valor,
      duracao_meses,
      ativo
    );

    return res.status(201).json({
      mensagem: 'Plano criado com sucesso!',
      id
    });

  } catch (err) {

    return res.status(500).json({
      erro: 'Erro ao criar plano.',
      detalhe: err.message
    });
  }
}

async function atualizar(req, res) {

  const { id } = req.params;

  const {
    nome,
    descricao,
    valor,
    duracao_meses,
    ativo
  } = req.body;

  if (!nome || !valor || !duracao_meses) {
    return res.status(400).json({
      erro: 'Nome, valor e duração em meses são obrigatórios.'
    });
  }

  try {

    const afetados = await planosModel.atualizar(
      id,
      nome,
      descricao,
      valor,
      duracao_meses,
      ativo
    );

    if (afetados === 0) {
      return res.status(404).json({
        erro: 'Plano não encontrado.'
      });
    }

    return res.json({
      mensagem: 'Plano atualizado com sucesso!'
    });

  } catch (err) {

    return res.status(500).json({
      erro: 'Erro ao atualizar plano.',
      detalhe: err.message
    });
  }
}

async function deletar(req, res) {

  const { id } = req.params;

  try {

    const afetados = await planosModel.deletar(id);

    if (afetados === 0) {
      return res.status(404).json({
        erro: 'Plano não encontrado.'
      });
    }

    return res.json({
      mensagem: 'Plano removido com sucesso!'
    });

  } catch (err) {

    return res.status(500).json({
      erro: 'Erro ao remover plano.',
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