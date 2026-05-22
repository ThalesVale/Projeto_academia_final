const request = require('supertest');
const jwt = require('jsonwebtoken');

jest.mock('../config/db', () => ({
  execute: jest.fn(),
  query: jest.fn(),
}));

const db = require('../config/db');
const app = require('../../server');

const token = jwt.sign({ id: 1, email: 'admin@test.com', perfil: 'admin' }, process.env.JWT_SECRET || 'segredo_super_secreto_academia_2024');

const treinoValido = {
  aluno_id: 1,
  instrutor_id: 1,
  nome_treino: 'Treino A - Peito e Tríceps',
  descricao: 'Supino, crucifixo, tríceps corda',
  data_inicio: '2024-01-15',
  data_fim: '2024-03-15',
};

describe('GET /treinos', () => {
  test('✅ Deve retornar status 200 e lista de treinos com nome do aluno e instrutor', async () => {
    db.query.mockResolvedValueOnce([[
      { id: 1, nome_treino: 'Treino A', aluno_id: 1, nome_aluno: 'Maria Silva', instrutor_id: 1, nome_instrutor: 'Carlos', especialidade: 'Musculação' },
    ]]);

    const res = await request(app)
      .get('/treinos')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body[0]).toHaveProperty('nome_aluno', 'Maria Silva');
    expect(res.body[0]).toHaveProperty('nome_instrutor', 'Carlos');
  });

  test('❌ Deve retornar 401 sem token', async () => {
    const res = await request(app).get('/treinos');
    expect(res.status).toBe(401);
  });
});

describe('POST /treinos', () => {
  test('✅ Deve criar um treino com sucesso', async () => {
    db.query.mockResolvedValueOnce([{ insertId: 7 }]);

    const res = await request(app)
      .post('/treinos')
      .set('Authorization', `Bearer ${token}`)
      .send(treinoValido);

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id', 7);
    expect(res.body.mensagem).toMatch(/sucesso/i);
  });

  test('❌ Deve retornar 400 quando aluno_id estiver faltando', async () => {
    const res = await request(app)
      .post('/treinos')
      .set('Authorization', `Bearer ${token}`)
      .send({ instrutor_id: 1, nome_treino: 'Treino B' });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('erro');
  });

  test('❌ Deve retornar 400 quando instrutor_id estiver faltando', async () => {
    const res = await request(app)
      .post('/treinos')
      .set('Authorization', `Bearer ${token}`)
      .send({ aluno_id: 1, nome_treino: 'Treino B' });

    expect(res.status).toBe(400);
  });

  test('❌ Deve retornar 400 quando nome_treino estiver faltando', async () => {
    const res = await request(app)
      .post('/treinos')
      .set('Authorization', `Bearer ${token}`)
      .send({ aluno_id: 1, instrutor_id: 1 });

    expect(res.status).toBe(400);
  });
});

describe('PUT /treinos/:id', () => {
  test('✅ Deve atualizar um treino existente', async () => {
    db.query.mockResolvedValueOnce([{ affectedRows: 1 }]);

    const res = await request(app)
      .put('/treinos/1')
      .set('Authorization', `Bearer ${token}`)
      .send({ ...treinoValido, nome_treino: 'Treino A Atualizado' });

    expect(res.status).toBe(200);
    expect(res.body.mensagem).toMatch(/atualizado/i);
  });

  test('❌ Deve retornar 404 se treino não existir', async () => {
    db.query.mockResolvedValueOnce([{ affectedRows: 0 }]);

    const res = await request(app)
      .put('/treinos/999')
      .set('Authorization', `Bearer ${token}`)
      .send(treinoValido);

    expect(res.status).toBe(404);
  });
});

describe('DELETE /treinos/:id', () => {
  test('✅ Deve remover um treino', async () => {
    db.query.mockResolvedValueOnce([{ affectedRows: 1 }]);

    const res = await request(app)
      .delete('/treinos/1')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.mensagem).toMatch(/removido/i);
  });

  test('❌ Deve retornar 404 se treino não existir', async () => {
    db.query.mockResolvedValueOnce([{ affectedRows: 0 }]);

    const res = await request(app)
      .delete('/treinos/999')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(404);
  });
});