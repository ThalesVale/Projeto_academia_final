const request = require('supertest');

jest.mock('../config/db', () => ({
  execute: jest.fn(),
  query: jest.fn(),
}));

const db = require('../config/db');
const app = require('../../server');

const usuarioValido = {
  nome: 'João Teste',
  email: 'joao@teste.com',
  senha: '123456',
};

describe('POST /auth/registrar', () => {
  test('✅ Deve registrar um novo usuário com sucesso', async () => {
    db.query
      .mockResolvedValueOnce([[]])
      .mockResolvedValueOnce([{ insertId: 1 }]);

    const res = await request(app)
      .post('/auth/registrar')
      .send(usuarioValido);

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('mensagem', 'Usuário registrado com sucesso!');
    expect(res.body).toHaveProperty('id', 1);
  });

  test('❌ Deve retornar erro 400 quando nome estiver faltando', async () => {
    const res = await request(app)
      .post('/auth/registrar')
      .send({ email: 'x@x.com', senha: '123' });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('erro');
  });

  test('❌ Deve retornar erro 400 quando email estiver faltando', async () => {
    const res = await request(app)
      .post('/auth/registrar')
      .send({ nome: 'Teste', senha: '123' });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('erro');
  });

  test('❌ Deve retornar erro 409 quando o email já estiver cadastrado', async () => {
    db.query.mockResolvedValueOnce([[{ id: 1, email: 'joao@teste.com' }]]);

    const res = await request(app)
      .post('/auth/registrar')
      .send(usuarioValido);

    expect(res.status).toBe(409);
    expect(res.body.erro).toMatch(/já cadastrado/i);
  });
});

describe('POST /auth/login', () => {
  const bcrypt = require('bcryptjs');

  test('✅ Deve fazer login e retornar um token JWT', async () => {
    const senhaHash = await bcrypt.hash('123456', 10);

    db.query.mockResolvedValueOnce([[{
      id: 1,
      nome: 'João Teste',
      email: 'joao@teste.com',
      senha: senhaHash,
      perfil: 'admin',
    }]]);

    const res = await request(app)
      .post('/auth/login')
      .send({ email: 'joao@teste.com', senha: '123456' });

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('token');
    expect(res.body.usuario.email).toBe('joao@teste.com');
  });

  test('❌ Deve retornar erro 401 com senha incorreta', async () => {
    const senhaHash = await bcrypt.hash('senha_certa', 10);

    db.query.mockResolvedValueOnce([[{
      id: 1,
      email: 'joao@teste.com',
      senha: senhaHash,
      perfil: 'admin',
    }]]);

    const res = await request(app)
      .post('/auth/login')
      .send({ email: 'joao@teste.com', senha: 'senha_errada' });

    expect(res.status).toBe(401);
    expect(res.body.erro).toMatch(/incorretos/i);
  });

  test('❌ Deve retornar erro 401 quando email não existe', async () => {
    db.query.mockResolvedValueOnce([[]]);

    const res = await request(app)
      .post('/auth/login')
      .send({ email: 'naoexiste@teste.com', senha: '123456' });

    expect(res.status).toBe(401);
  });

  test('❌ Deve retornar erro 400 quando campos faltarem', async () => {
    const res = await request(app)
      .post('/auth/login')
      .send({ email: 'joao@teste.com' });

    expect(res.status).toBe(400);
  });
});