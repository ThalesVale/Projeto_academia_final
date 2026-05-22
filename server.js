import express from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './src/config/swagger.js';
import dotenv from 'dotenv';

import authRoute from './src/routes/authRoute.js';
import usuarioRoute from './src/routes/usuarioRoute.js';
import planosRoute from './src/routes/planosRoute.js';
import instrutoresRoute from './src/routes/instrutoresRoute.js';
import alunosRoute from './src/routes/alunosRoute.js';
import treinosRoute from './src/routes/treinosRoute.js';
import frequenciasRoute from './src/routes/frequenciasRoute.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));


app.use('/auth', authRoute);
app.use('/usuarios', usuarioRoute);
app.use('/planos', planosRoute);
app.use('/instrutores', instrutoresRoute);
app.use('/alunos', alunosRoute);
app.use('/treinos', treinosRoute);
app.use('/frequencias', frequenciasRoute);

app.get('/', (req, res) => {
  res.json({
    mensagem: '🏋️ Academia API funcionando!',
    documentacao: '/docs',
    versao: '1.0.0',
  });
});

const PORT = process.env.PORT || 3000;

app.get('/teste', (req, res) => {
  res.send('Backend funcionando!');
});

//app.listen(PORT, () => {
 // console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
  //console.log(`📚 Documentação em http://localhost:${PORT}/docs`);
//});

if (process.env.NODE_ENV !== 'test') {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
    console.log(`📚 Documentação em http://localhost:${PORT}/docs`);
  });
}
export default app;
