const request = require('supertest');
const jwt = require('jsonwebtoken');

jest.mock('../config/db', () => ({
  execute: jest.fn(),
  query: jest.fn(),
}));

const db = require('../config/db');
const app = require('../../server');

const token = jwt.sign({ id: 1, email: 'admin@test.com', perfil: 'admin' }, process.env.JWT_SECRET || 'segredo_super_secreto_academia_2024');

describe('GET /usuarios', () => {
  test('✅ Deve retornar status 200 e lista de usuários', async () => {
    db.query.mockResolvedValueOnce([[
      { id: 1, nome: 'Admin', email: 'admin@test.com', perfil: 'admin' },
      { id: 2, nome: 'Gerente', email: 'gerente@test.com', perfil: 'admin' },
    ]]);

    const res = await request(app)
      .get('/usuarios')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBe(2);
  });

  test('❌ Deve retornar 401 sem token', async () => {
    const res = await request(app).get('/usuarios');
    expect(res.status).toBe(401);
  });
});

describe('POST /usuarios', () => {
  test('✅ Deve criar um usuário com sucesso', async () => {
    db.query
      .mockResolvedValueOnce([[]])
      .mockResolvedValueOnce([{ insertId: 5 }]);

    const res = await request(app)
      .post('/usuarios')
      .set('Authorization', `Bearer ${token}`)
      .send({ nome: 'Novo User', email: 'novo@test.com', senha: '123456' });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id', 5);
  });

  test('❌ Deve retornar 400 quando nome estiver faltando', async () => {
    const res = await request(app)
      .post('/usuarios')
      .set('Authorization', `Bearer ${token}`)
      .send({ email: 'x@test.com', senha: '123' });

    expect(res.status).toBe(400);
  });

  test('❌ Deve retornar 409 se email já cadastrado', async () => {
    db.query.mockResolvedValueOnce([[{ id: 1 }]]);

    const res = await request(app)
      .post('/usuarios')
      .set('Authorization', `Bearer ${token}`)
      .send({ nome: 'Teste', email: 'existe@test.com', senha: '123' });

    expect(res.status).toBe(409);
  });
});

describe('PUT /usuarios/:id', () => {
  test('✅ Deve atualizar usuário existente', async () => {
    db.query.mockResolvedValueOnce([{ affectedRows: 1 }]);

    const res = await request(app)
      .put('/usuarios/1')
      .set('Authorization', `Bearer ${token}`)
      .send({ nome: 'Admin Editado', email: 'admin@test.com', perfil: 'admin' });

    expect(res.status).toBe(200);
    expect(res.body.mensagem).toMatch(/atualizado/i);
  });

  test('❌ Deve retornar 404 se usuário não existir', async () => {
    db.query.mockResolvedValueOnce([{ affectedRows: 0 }]);

    const res = await request(app)
      .put('/usuarios/999')
      .set('Authorization', `Bearer ${token}`)
      .send({ nome: 'X', email: 'x@test.com', perfil: 'admin' });

    expect(res.status).toBe(404);
  });
});

describe('DELETE /usuarios/:id', () => {
  test('✅ Deve deletar um usuário', async () => {
    db.query.mockResolvedValueOnce([{ affectedRows: 1 }]);

    const res = await request(app)
      .delete('/usuarios/1')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.mensagem).toMatch(/removido/i);
  });

  test('❌ Deve retornar 404 se usuário não existir', async () => {
    db.query.mockResolvedValueOnce([{ affectedRows: 0 }]);

    const res = await request(app)
      .delete('/usuarios/999')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(404);
  });
});