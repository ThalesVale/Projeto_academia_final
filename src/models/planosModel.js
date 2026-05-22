import db from '../config/db.js';

async function listarTodos() {

  const [rows] = await db.query(`
    SELECT *
    FROM planos
  `);

  return rows;
}

async function criar(
  nome,
  descricao,
  valor,
  duracao_meses,
  ativo
) {

  const [result] = await db.query(
    `
    INSERT INTO planos
    (nome, descricao, valor, duracao_meses, ativo)
    VALUES (?, ?, ?, ?, ?)
    `,
    [
      nome,
      descricao,
      valor,
      duracao_meses,
      ativo
    ]
  );

  return result.insertId;
}

async function atualizar(
  id,
  nome,
  descricao,
  valor,
  duracao_meses,
  ativo
) {

  const [result] = await db.query(
    `
    UPDATE planos
    SET
      nome = ?,
      descricao = ?,
      valor = ?,
      duracao_meses = ?,
      ativo = ?
    WHERE id = ?
    `,
    [
      nome,
      descricao,
      valor,
      duracao_meses,
      ativo,
      id
    ]
  );

  return result.affectedRows;
}

async function deletar(id) {

  const [result] = await db.query(
    'DELETE FROM planos WHERE id = ?',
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