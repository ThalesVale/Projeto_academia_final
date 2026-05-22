import frequenciasModel from '../models/frequenciasModel.js';

async function listar(req, res) {
  try {
    const frequencias = await frequenciasModel.listarTodos();

    return res.json(frequencias);

  } catch (err) {

    return res.status(500).json({
      erro: 'Erro ao listar frequências.',
      detalhe: err.message
    });
  }
}

async function criar(req, res) {

  const {
    aluno_id,
    data_frequencia,
    presente,
    observacao
  } = req.body;

  if (!aluno_id || !data_frequencia) {
    return res.status(400).json({
      erro: 'aluno_id e data_frequencia são obrigatórios.'
    });
  }

  try {

    const id = await frequenciasModel.criar(
      aluno_id,
      data_frequencia,
      presente,
      observacao
    );

    return res.status(201).json({
      mensagem: 'Frequência registrada com sucesso!',
      id
    });

  } catch (err) {

    return res.status(500).json({
      erro: 'Erro ao registrar frequência.',
      detalhe: err.message
    });
  }
}

async function atualizar(req, res) {

  const { id } = req.params;

  const {
    aluno_id,
    data_frequencia,
    presente,
    observacao
  } = req.body;

  if (!aluno_id || !data_frequencia) {
    return res.status(400).json({
      erro: 'aluno_id e data_frequencia são obrigatórios.'
    });
  }

  try {

    const afetados = await frequenciasModel.atualizar(
      id,
      aluno_id,
      data_frequencia,
      presente,
      observacao
    );

    if (afetados === 0) {
      return res.status(404).json({
        erro: 'Frequência não encontrada.'
      });
    }

    return res.json({
      mensagem: 'Frequência atualizada com sucesso!'
    });

  } catch (err) {

    return res.status(500).json({
      erro: 'Erro ao atualizar frequência.',
      detalhe: err.message
    });
  }
}

async function deletar(req, res) {

  const { id } = req.params;

  try {

    const afetados = await frequenciasModel.deletar(id);

    if (afetados === 0) {
      return res.status(404).json({
        erro: 'Frequência não encontrada.'
      });
    }

    return res.json({
      mensagem: 'Frequência removida com sucesso!'
    });

  } catch (err) {

    return res.status(500).json({
      erro: 'Erro ao remover frequência.',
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