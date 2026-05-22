import db from '../config/db.js';

async function listarTodos() {

  const [rows] = await db.query(`
    SELECT *
    FROM instrutores
  `);

  return rows;
}

async function criar(
  nome,
  especialidade,
  telefone,
  email
) {

  const [result] = await db.query(
    `
    INSERT INTO instrutores
    (nome, especialidade, telefone, email)
    VALUES (?, ?, ?, ?)
    `,
    [
      nome,
      especialidade,
      telefone,
      email
    ]
  );

  return result.insertId;
}

async function atualizar(
  id,
  nome,
  especialidade,
  telefone,
  email
) {

  const [result] = await db.query(
    `
    UPDATE instrutores
    SET
      nome = ?,
      especialidade = ?,
      telefone = ?,
      email = ?
    WHERE id = ?
    `,
    [
      nome,
      especialidade,
      telefone,
      email,
      id
    ]
  );

  return result.affectedRows;
}

async function deletar(id) {

  const [result] = await db.query(
    'DELETE FROM instrutores WHERE id = ?',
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