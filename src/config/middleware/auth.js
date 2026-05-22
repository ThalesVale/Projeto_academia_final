import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

function verificarToken(req, res, next) {
  // Pega o cabeçalho Authorization da requisição
  const authHeader = req.headers['authorization'];

  // Verifica se o cabeçalho existe
  if (!authHeader) {
    return res.status(401).json({
      erro: 'Token não fornecido. Faça login para obter um token.',
    });
  }

  // Formato esperado: Bearer TOKEN
  const partes = authHeader.split(' ');

  if (partes.length !== 2 || partes[0] !== 'Bearer') {
    return res.status(401).json({
      erro: 'Token mal formatado. Use: Bearer SEU_TOKEN',
    });
  }

  const token = partes[1];

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({
        erro: 'Token inválido ou expirado. Faça login novamente.',
      });
    }

    req.usuario = decoded;

    next();
  });
}

export default verificarToken;