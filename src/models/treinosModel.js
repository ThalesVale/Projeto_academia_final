import db from '../config/db.js';

async function listarTodos() {
  const [rows] = await db.query(`
    SELECT
      treinos.*,
      alunos.nome AS aluno,
      instrutores.nome AS instrutor
    FROM treinos
    LEFT JOIN alunos ON treinos.aluno_id = alunos.id
    LEFT JOIN instrutores ON treinos.instrutor_id = instrutores.id
  `);
  return rows;
}

async function criar(
  aluno_id,
  instrutor_id,
  nome_treino,
  descricao,
  data_inicio,
  data_fim
) {

  const [result] = await db.query(
    `
    INSERT INTO treinos
    (
      aluno_id,
      instrutor_id,
      nome_treino,
      descricao,
      data_inicio,
      data_fim
    )
    VALUES (?, ?, ?, ?, ?, ?)
    `,
    [
      aluno_id,
      instrutor_id,
      nome_treino,
      descricao,
      data_inicio,
      data_fim
    ]
  );

  return result.insertId;
}

async function atualizar(
  id,
  aluno_id,
  instrutor_id,
  nome_treino,
  descricao,
  data_inicio,
  data_fim
) {

  const [result] = await db.query(
    `
    UPDATE treinos
    SET
      aluno_id = ?,
      instrutor_id = ?,
      nome_treino = ?,
      descricao = ?,
      data_inicio = ?,
      data_fim = ?
    WHERE id = ?
    `,
    [
      aluno_id,
      instrutor_id,
      nome_treino,
      descricao,
      data_inicio,
      data_fim,
      id
    ]
  );

  return result.affectedRows;
}

async function deletar(id) {

  const [result] = await db.query(
    'DELETE FROM treinos WHERE id = ?',
    [id]
  );

  return result.affectedRows;
}

export default {
  listarTodos,
  criar,
  atualizar,
  deletar
};