const request = require('supertest');
const jwt = require('jsonwebtoken');

jest.mock('../config/db', () => ({
  execute: jest.fn(),
  query: jest.fn(),
}));

const db = require('../config/db');
const app = require('../../server');

const token = jwt.sign({ id: 1, email: 'admin@test.com', perfil: 'admin' }, process.env.JWT_SECRET || 'segredo_super_secreto_academia_2024');

describe('GET /instrutores', () => {
  test('✅ Deve retornar status 200 e lista de instrutores', async () => {
    db.query.mockResolvedValueOnce([[
      { id: 1, nome: 'Carlos', especialidade: 'Musculação', telefone: '(11)99999-0000', email: 'carlos@academia.com' },
      { id: 2, nome: 'Ana', especialidade: 'Yoga', telefone: '(11)88888-0000', email: 'ana@academia.com' },
    ]]);

    const res = await request(app)
      .get('/instrutores')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBe(2);
    expect(res.body[0]).toHaveProperty('especialidade', 'Musculação');
  });

  test('❌ Deve retornar 401 sem token', async () => {
    const res = await request(app).get('/instrutores');
    expect(res.status).toBe(401);
  });
});

describe('POST /instrutores', () => {
  test('✅ Deve cadastrar um instrutor com sucesso', async () => {
    db.query.mockResolvedValueOnce([{ insertId: 3 }]);

    const res = await request(app)
      .post('/instrutores')
      .set('Authorization', `Bearer ${token}`)
      .send({ nome: 'Pedro', especialidade: 'Funcional', telefone: '(11)77777-0000', email: 'pedro@academia.com' });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id', 3);
    expect(res.body.mensagem).toMatch(/sucesso/i);
  });

  test('❌ Deve retornar 400 quando nome estiver faltando', async () => {
    const res = await request(app)
      .post('/instrutores')
      .set('Authorization', `Bearer ${token}`)
      .send({ especialidade: 'Pilates' });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('erro');
  });

  test('✅ Deve cadastrar instrutor apenas com o nome (outros campos opcionais)', async () => {
    db.query.mockResolvedValueOnce([{ insertId: 4 }]);

    const res = await request(app)
      .post('/instrutores')
      .set('Authorization', `Bearer ${token}`)
      .send({ nome: 'Lucia' });

    expect(res.status).toBe(201);
  });
});

describe('PUT /instrutores/:id', () => {
  test('✅ Deve atualizar um instrutor existente', async () => {
    db.query.mockResolvedValueOnce([{ affectedRows: 1 }]);

    const res = await request(app)
      .put('/instrutores/1')
      .set('Authorization', `Bearer ${token}`)
      .send({ nome: 'Carlos Atualizado', especialidade: 'Crossfit' });

    expect(res.status).toBe(200);
    expect(res.body.mensagem).toMatch(/atualizado/i);
  });

  test('❌ Deve retornar 404 se instrutor não existir', async () => {
    db.query.mockResolvedValueOnce([{ affectedRows: 0 }]);

    const res = await request(app)
      .put('/instrutores/999')
      .set('Authorization', `Bearer ${token}`)
      .send({ nome: 'Ninguém' });

    expect(res.status).toBe(404);
  });
});

describe('DELETE /instrutores/:id', () => {
  test('✅ Deve remover um instrutor', async () => {
    db.query.mockResolvedValueOnce([{ affectedRows: 1 }]);

    const res = await request(app)
      .delete('/instrutores/1')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.mensagem).toMatch(/removido/i);
  });

  test('❌ Deve retornar 404 se instrutor não existir', async () => {
    db.query.mockResolvedValueOnce([{ affectedRows: 0 }]);

    const res = await request(app)
      .delete('/instrutores/999')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(404);
  });
});