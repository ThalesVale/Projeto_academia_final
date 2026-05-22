import db from '../config/db.js';

async function buscarPorEmail(email) {

  const [rows] = await db.query(
    'SELECT * FROM usuarios WHERE email = ?',
    [email]
  );

  return rows[0];
}

async function criarUsuario(nome, email, senha, perfil) {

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

export default {
  buscarPorEmail,
  criarUsuario
};