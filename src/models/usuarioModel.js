import db from '../config/db.js';

async function listarTodos() {

  const [rows] = await db.query(`
    SELECT id, nome, email, perfil
    FROM usuarios
  `);

  return rows;
}

async function buscarPorEmail(email) {

  const [rows] = await db.query(
    'SELECT * FROM usuarios WHERE email = ?',
    [email]
  );

  return rows[0];
}

async function criar(nome, email, senha, perfil) {

  const [result] = await db.query(
    `
    INSERT INTO usuarios
    (nome, email, senha, perfil)
    VALUES (?, ?, ?, ?)
    `,
    [nome, email, senha, perfil]
  );

  return result.insertId;
}

async function atualizar(id, nome, email, perfil) {

  const [result] = await db.query(
    `
    UPDATE usuarios
    SET nome = ?, email = ?, perfil = ?
    WHERE id = ?
    `,
    [nome, email, perfil, id]
  );

  return result.affectedRows;
}

async function deletar(id) {

  const [result] = await db.query(
    'DELETE FROM usuarios WHERE id = ?',
    [id]
  );

  return result.affectedRows;
}

export default {
  listarTodos,
  buscarPorEmail,
  criar,
  atualizar,
  deletar
};