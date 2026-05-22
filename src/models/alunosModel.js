import db from '../config/db.js';

async function listarTodos() {
  const [rows] = await db.query(`
    SELECT alunos.*, planos.nome AS plano
    FROM alunos
    LEFT JOIN planos
    ON alunos.plano_id = planos.id
  `);

  return rows;
}

async function criar(
  nome,
  cpf,
  telefone,
  email,
  data_nascimento,
  plano_id,
  status
) {

  const [result] = await db.query(
    `
    INSERT INTO alunos
    (nome, cpf, telefone, email, data_nascimento, plano_id, status)
    VALUES (?, ?, ?, ?, ?, ?, ?)
    `,
    [
      nome,
      cpf,
      telefone,
      email,
      data_nascimento,
      plano_id,
      status
    ]
  );

  return result.insertId;
}

async function atualizar(
  id,
  nome,
  cpf,
  telefone,
  email,
  data_nascimento,
  plano_id,
  status
) {

  const [result] = await db.query(
    `
    UPDATE alunos
    SET
      nome = ?,
      cpf = ?,
      telefone = ?,
      email = ?,
      data_nascimento = ?,
      plano_id = ?,
      status = ?
    WHERE id = ?
    `,
    [
      nome,
      cpf,
      telefone,
      email,
      data_nascimento,
      plano_id,
      status,
      id
    ]
  );

  return result.affectedRows;
}

async function deletar(id) {

  const [result] = await db.query(
    'DELETE FROM alunos WHERE id = ?',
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