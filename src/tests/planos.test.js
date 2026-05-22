const request = require('supertest');
const jwt = require('jsonwebtoken');

jest.mock('../config/db', () => ({
  execute: jest.fn(),
  query: jest.fn(),
}));

const db = require('../config/db');
const app = require('../../server');

const token = jwt.sign({ id: 1, email: 'admin@test.com', perfil: 'admin' }, process.env.JWT_SECRET || 'segredo_super_secreto_academia_2024');

describe('GET /planos', () => {
  test('✅ Deve retornar status 200 e lista de planos', async () => {
    db.query.mockResolvedValueOnce([[
      { id: 1, nome: 'Básico', valor: 89.90, duracao_meses: 1, ativo: true },
      { id: 2, nome: 'Premium', valor: 149.90, duracao_meses: 3, ativo: true },
    ]]);

    const res = await request(app)
      .get('/planos')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body[0]).toHaveProperty('nome', 'Básico');
  });

  test('❌ Deve retornar 401 sem autenticação', async () => {
    const res = await request(app).get('/planos');
    expect(res.status).toBe(401);
  });
});

describe('POST /planos', () => {
  test('✅ Deve criar um plano com sucesso', async () => {
    db.query.mockResolvedValueOnce([{ insertId: 3 }]);

    const res = await request(app)
      .post('/planos')
      .set('Authorization', `Bearer ${token}`)
      .send({ nome: 'Anual', descricao: 'Plano anual', valor: 599.90, duracao_meses: 12, ativo: true });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id', 3);
    expect(res.body.mensagem).toMatch(/sucesso/i);
  });

  test('❌ Deve retornar 400 quando nome estiver faltando', async () => {
    const res = await request(app)
      .post('/planos')
      .set('Authorization', `Bearer ${token}`)
      .send({ valor: 99.90, duracao_meses: 1 });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('erro');
  });

  test('❌ Deve retornar 400 quando valor estiver faltando', async () => {
    const res = await request(app)
      .post('/planos')
      .set('Authorization', `Bearer ${token}`)
      .send({ nome: 'Semestral', duracao_meses: 6 });

    expect(res.status).toBe(400);
  });

  test('❌ Deve retornar 400 quando duração estiver faltando', async () => {
    const res = await request(app)
      .post('/planos')
      .set('Authorization', `Bearer ${token}`)
      .send({ nome: 'Semestral', valor: 299 });

    expect(res.status).toBe(400);
  });
});

describe('PUT /planos/:id', () => {
  test('✅ Deve atualizar um plano existente', async () => {
    db.query.mockResolvedValueOnce([{ affectedRows: 1 }]);

    const res = await request(app)
      .put('/planos/1')
      .set('Authorization', `Bearer ${token}`)
      .send({ nome: 'Básico Plus', valor: 99.90, duracao_meses: 1, ativo: true });

    expect(res.status).toBe(200);
    expect(res.body.mensagem).toMatch(/atualizado/i);
  });

  test('❌ Deve retornar 404 se plano não existir', async () => {
    db.query.mockResolvedValueOnce([{ affectedRows: 0 }]);

    const res = await request(app)
      .put('/planos/999')
      .set('Authorization', `Bearer ${token}`)
      .send({ nome: 'X', valor: 10, duracao_meses: 1, ativo: true });

    expect(res.status).toBe(404);
  });
});

describe('DELETE /planos/:id', () => {
  test('✅ Deve remover um plano', async () => {
    db.query.mockResolvedValueOnce([{ affectedRows: 1 }]);

    const res = await request(app)
      .delete('/planos/1')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.mensagem).toMatch(/removido/i);
  });

  test('❌ Deve retornar 404 se plano não existir', async () => {
    db.query.mockResolvedValueOnce([{ affectedRows: 0 }]);

    const res = await request(app)
      .delete('/planos/999')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(404);
  });
});