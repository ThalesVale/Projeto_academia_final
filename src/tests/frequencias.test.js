const request = require('supertest');
const jwt = require('jsonwebtoken');

jest.mock('../config/db', () => ({
  execute: jest.fn(),
  query: jest.fn(),
}));

const db = require('../config/db');
const app = require('../../server');

const token = jwt.sign({ id: 1, email: 'admin@test.com', perfil: 'admin' }, process.env.JWT_SECRET || 'segredo_super_secreto_academia_2024');

const frequenciaValida = {
  aluno_id: 1,
  data_frequencia: '2024-01-20',
  presente: true,
  observacao: 'Chegou no horário',
};

describe('GET /frequencias', () => {
  test('✅ Deve retornar status 200 e lista de frequências com nome do aluno', async () => {
    db.query.mockResolvedValueOnce([[
      { id: 1, aluno_id: 1, nome_aluno: 'Maria Silva', data_frequencia: '2024-01-20', presente: true },
      { id: 2, aluno_id: 2, nome_aluno: 'João Costa', data_frequencia: '2024-01-20', presente: false },
    ]]);

    const res = await request(app)
      .get('/frequencias')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body[0]).toHaveProperty('nome_aluno', 'Maria Silva');
    expect(res.body[0]).toHaveProperty('presente', true);
  });

  test('❌ Deve retornar 401 sem token', async () => {
    const res = await request(app).get('/frequencias');
    expect(res.status).toBe(401);
  });
});

describe('POST /frequencias', () => {
  test('✅ Deve registrar uma frequência com sucesso', async () => {
    db.query.mockResolvedValueOnce([{ insertId: 15 }]);

    const res = await request(app)
      .post('/frequencias')
      .set('Authorization', `Bearer ${token}`)
      .send(frequenciaValida);

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id', 15);
    expect(res.body.mensagem).toMatch(/sucesso/i);
  });

  test('❌ Deve retornar 400 quando aluno_id estiver faltando', async () => {
    const res = await request(app)
      .post('/frequencias')
      .set('Authorization', `Bearer ${token}`)
      .send({ data_frequencia: '2024-01-20' });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('erro');
  });

  test('❌ Deve retornar 400 quando data_frequencia estiver faltando', async () => {
    const res = await request(app)
      .post('/frequencias')
      .set('Authorization', `Bearer ${token}`)
      .send({ aluno_id: 1 });

    expect(res.status).toBe(400);
  });

  test('✅ Deve registrar frequência com presente=false (falta justificada)', async () => {
    db.query.mockResolvedValueOnce([{ insertId: 16 }]);

    const res = await request(app)
      .post('/frequencias')
      .set('Authorization', `Bearer ${token}`)
      .send({ aluno_id: 1, data_frequencia: '2024-01-21', presente: false, observacao: 'Atestado médico' });

    expect(res.status).toBe(201);
  });
});

describe('PUT /frequencias/:id', () => {
  test('✅ Deve atualizar uma frequência existente', async () => {
    db.query.mockResolvedValueOnce([{ affectedRows: 1 }]);

    const res = await request(app)
      .put('/frequencias/1')
      .set('Authorization', `Bearer ${token}`)
      .send({ ...frequenciaValida, observacao: 'Observação atualizada' });

    expect(res.status).toBe(200);
    expect(res.body.mensagem).toMatch(/atualizada/i);
  });

  test('❌ Deve retornar 404 se frequência não existir', async () => {
    db.query.mockResolvedValueOnce([{ affectedRows: 0 }]);

    const res = await request(app)
      .put('/frequencias/999')
      .set('Authorization', `Bearer ${token}`)
      .send(frequenciaValida);

    expect(res.status).toBe(404);
  });
});

describe('DELETE /frequencias/:id', () => {
  test('✅ Deve remover uma frequência', async () => {
    db.query.mockResolvedValueOnce([{ affectedRows: 1 }]);

    const res = await request(app)
      .delete('/frequencias/1')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.mensagem).toMatch(/removida/i);
  });

  test('❌ Deve retornar 404 se frequência não existir', async () => {
    db.query.mockResolvedValueOnce([{ affectedRows: 0 }]);

    const res = await request(app)
      .delete('/frequencias/999')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(404);
  });
});