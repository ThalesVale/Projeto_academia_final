import db from '../config/db.js';

async function listarTodos() {
  const [rows] = await db.query(`
    SELECT
      frequencias.*,
      alunos.nome AS aluno
    FROM frequencias
    LEFT JOIN alunos ON frequencias.aluno_id = alunos.id
  `);
  return rows;
}
 

async function criar(
  aluno_id,
  data_frequencia,
  presente,
  observacao
) {

  const [result] = await db.query(
    `
    INSERT INTO frequencias
    (aluno_id, data_frequencia, presente, observacao)
    VALUES (?, ?, ?, ?)
    `,
    [
      aluno_id,
      data_frequencia,
      presente,
      observacao
    ]
  );

  return result.insertId;
}

async function atualizar(
  id,
  aluno_id,
  data_frequencia,
  presente,
  observacao
) {

  const [result] = await db.query(
    `
    UPDATE frequencias
    SET
      aluno_id = ?,
      data_frequencia = ?,
      presente = ?,
      observacao = ?
    WHERE id = ?
    `,
    [
      aluno_id,
      data_frequencia,
      presente,
      observacao,
      id
    ]
  );

  return result.affectedRows;
}

async function deletar(id) {

  const [result] = await db.query(
    'DELETE FROM frequencias WHERE id = ?',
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