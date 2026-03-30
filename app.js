// ============================================================
// APP.JS - Arquivo Principal com dotenv
// ============================================================

// Carregar variáveis de ambiente ANTES de tudo
require('dotenv').config();

const express = require('express');
const app = express();

// Porta vem do .env, ou usa 3000 como padrão
const PORT = process.env.PORT || 3000;

// ============================================================
// MIDDLEWARES
// ============================================================

app.use(express.json());

// ============================================================
// ROTAS
// ============================================================

const alunosRoutes = require('./src/Routes/alunoRoutes');
app.use('/aluno', alunosRoutes);

const cursoRoutes = require('./src/Routes/cursoRoutes');
app.use('/curso', cursoRoutes);

const turmaRoutes = require('./src/Routes/turmaRoutes');
app.use('/turmas', turmaRoutes);

app.get('/', (req, res) => {
  res.json({
    mensagem: 'API de Alunos com PostgreSQL',
    versao: '3.0',
    ambiente: process.env.NODE_ENV || 'development',
    banco: 'PostgreSQL'
  });
});

// ============================================================
// INICIAR SERVIDOR
// ============================================================

app.listen(PORT, () => {
  console.log('='.repeat(50));
  console.log('🚀 Servidor rodando!');
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`💾 Banco: PostgreSQL (${process.env.DB_NAME})`);
  console.log(`🌍 Ambiente: ${process.env.NODE_ENV || 'development'}`);
  console.log('='.repeat(50));
});