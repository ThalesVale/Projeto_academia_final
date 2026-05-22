const request = require('supertest');
const jwt = require('jsonwebtoken');

jest.mock('../config/db', () => ({
  execute: jest.fn(),
  query: jest.fn(),
}));

const db = require('../config/db');
const app = require('../../server');

const token = jwt.sign({ id: 1, email: 'admin@test.com', perfil: 'admin' }, process.env.JWT_SECRET || 'segredo_super_secreto_academia_2024');

const alunoValido = {
  nome: 'Sophia Laura',
  cpf: '123.456.789-00',
  telefone: '(11) 91111-2222',
  email: 'maria@email.com',
  data_nascimento: '1995-06-15',
  plano_id: 1,
  status: 'ativo',
};

describe('GET /alunos', () => {
  test('✅ Deve retornar status 200 e lista de alunos com nome do plano', async () => {
    db.query.mockResolvedValueOnce([[
      { id: 1, nome: 'Sophia Laura', cpf: '123.456.789-00', nome_plano: 'Básico', valor_plano: 89.90 },
      { id: 2, nome: 'João Costa', cpf: '987.654.321-00', nome_plano: null, valor_plano: null },
    ]]);

    const res = await request(app)
      .get('/alunos')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body[0]).toHaveProperty('nome_plano');
  });

  test('❌ Deve retornar 401 sem token', async () => {
    const res = await request(app).get('/alunos');
    expect(res.status).toBe(401);
  });
});

describe('POST /alunos', () => {
  test('✅ Deve cadastrar um aluno com sucesso', async () => {
    db.query.mockResolvedValueOnce([{ insertId: 10 }]);

    const res = await request(app)
      .post('/alunos')
      .set('Authorization', `Bearer ${token}`)
      .send(alunoValido);

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id', 10);
    expect(res.body.mensagem).toMatch(/sucesso/i);
  });

  test('❌ Deve retornar 400 quando nome estiver faltando', async () => {
    const res = await request(app)
      .post('/alunos')
      .set('Authorization', `Bearer ${token}`)
      .send({ cpf: '111.222.333-44' });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('erro');
  });

  test('❌ Deve retornar 400 quando CPF estiver faltando', async () => {
    const res = await request(app)
      .post('/alunos')
      .set('Authorization', `Bearer ${token}`)
      .send({ nome: 'Aluno Sem CPF' });

    expect(res.status).toBe(400);
  });

  test('❌ Deve retornar 409 quando CPF já estiver cadastrado', async () => {
    const erroDuplicado = new Error('Duplicate entry');
    erroDuplicado.code = 'ER_DUP_ENTRY';
    db.query.mockRejectedValueOnce(erroDuplicado);

    const res = await request(app)
      .post('/alunos')
      .set('Authorization', `Bearer ${token}`)
      .send(alunoValido);

    expect(res.status).toBe(409);
    expect(res.body.erro).toMatch(/CPF já cadastrado/i);
  });
});

describe('PUT /alunos/:id', () => {
  test('✅ Deve atualizar um aluno existente', async () => {
    db.query.mockResolvedValueOnce([{ affectedRows: 1 }]);

    const res = await request(app)
      .put('/alunos/1')
      .set('Authorization', `Bearer ${token}`)
      .send({ ...alunoValido, status: 'inativo' });

    expect(res.status).toBe(200);
    expect(res.body.mensagem).toMatch(/atualizado/i);
  });

  test('❌ Deve retornar 404 se aluno não existir', async () => {
    db.query.mockResolvedValueOnce([{ affectedRows: 0 }]);

    const res = await request(app)
      .put('/alunos/999')
      .set('Authorization', `Bearer ${token}`)
      .send(alunoValido);

    expect(res.status).toBe(404);
  });
});

describe('DELETE /alunos/:id', () => {
  test('✅ Deve remover um aluno', async () => {
    db.query.mockResolvedValueOnce([{ affectedRows: 1 }]);

    const res = await request(app)
      .delete('/alunos/1')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
  });

  test('❌ Deve retornar 404 se aluno não existir', async () => {
    db.query.mockResolvedValueOnce([{ affectedRows: 0 }]);

    const res = await request(app)
      .delete('/alunos/999')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(404);
  });
});