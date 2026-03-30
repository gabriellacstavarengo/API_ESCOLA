// Importar o Express para criar o router
const express = require('express');
const router = express.Router();

// Importar as funções do Controller
const turmaController = require('../Controllers/turmaController');

// ============================================================
// DEFINIÇÃO DAS ROTAS
// ============================================================

// GET /turmas - Listar todos os turmas
router.get('/', turmaController.listarTodos);

// GET /turmas/:id - Buscar turma específico por ID
router.get('/:id', turmaController.buscarPorId);

// POST /turmas - Criar nova turma
router.post('/', turmaController.criar);

// PUT /turmas/:id - Atualizar turma completa
router.put('/:id', turmaController.atualizar);

// DELETE /turmas/:id - Deletar turma
router.delete('/:id', turmaController.deletar);

// ============================================================
// EXPORTAR O ROUTER
// ============================================================
module.exports = router;