import alunosModel from '../models/alunosModel.js';

async function listar(req, res) {
  try {
    const alunos = await alunosModel.listarTodos();
    return res.json(alunos);
  } catch (err) {
    return res.status(500).json({
      erro: 'Erro ao listar alunos.',
      detalhe: err.message
    });
  }
}

async function criar(req, res) {
  const { nome, cpf, telefone, email, data_nascimento, plano_id, status } = req.body;

  if (!nome || !cpf) {
    return res.status(400).json({
      erro: 'Nome e CPF são obrigatórios.'
    });
  }

  try {
    const id = await alunosModel.criar(
      nome,
      cpf,
      telefone,
      email,
      data_nascimento,
      plano_id,
      status
    );

    return res.status(201).json({
      mensagem: 'Aluno cadastrado com sucesso!',
      id
    });

  } catch (err) {

    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({
        erro: 'CPF já cadastrado.'
      });
    }

    return res.status(500).json({
      erro: 'Erro ao cadastrar aluno.',
      detalhe: err.message
    });
  }
}

async function atualizar(req, res) {
  const { id } = req.params;

  const {
    nome,
    cpf,
    telefone,
    email,
    data_nascimento,
    plano_id,
    status
  } = req.body;

  if (!nome || !cpf) {
    return res.status(400).json({
      erro: 'Nome e CPF são obrigatórios.'
    });
  }

  try {

    const afetados = await alunosModel.atualizar(
      id,
      nome,
      cpf,
      telefone,
      email,
      data_nascimento,
      plano_id,
      status
    );

    if (afetados === 0) {
      return res.status(404).json({
        erro: 'Aluno não encontrado.'
      });
    }

    return res.json({
      mensagem: 'Aluno atualizado com sucesso!'
    });

  } catch (err) {

    return res.status(500).json({
      erro: 'Erro ao atualizar aluno.',
      detalhe: err.message
    });
  }
}

async function deletar(req, res) {
  const { id } = req.params;

  try {

    const afetados = await alunosModel.deletar(id);

    if (afetados === 0) {
      return res.status(404).json({
        erro: 'Aluno não encontrado.'
      });
    }

    return res.json({
      mensagem: 'Aluno removido com sucesso!'
    });

  } catch (err) {

    return res.status(500).json({
      erro: 'Erro ao remover aluno.',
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