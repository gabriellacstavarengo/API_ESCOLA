// Importar o Express para criar o router
const express = require('express');
const router = express.Router();

// Importar as funções do Controller
const alunoController = require('../Controllers/alunoController');

// ============================================================
// DEFINIÇÃO DAS ROTAS
// ============================================================

// GET /alunos - Listar todos os alunos
router.get('/', alunoController.listarTodos);

// GET /alunos/:id - Buscar aluno específico por RM
router.get('/:rm', alunoController.buscarPorRm);

// POST /alunos - Criar novo aluno
router.post('/', alunoController.criar);

// PUT /alunos/:rm - Atualizar aluno completo
router.put('/:rm', alunoController.atualizar);

// DELETE /alunos/:rm - Deletar aluno
router.delete('/:rm', alunoController.deletar);

// ============================================================
// EXPORTAR O ROUTER
// ============================================================
module.exports = router;

