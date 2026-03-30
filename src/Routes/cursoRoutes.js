// Importar o Express para criar o router
const express = require('express');
const router = express.Router();

// Importar as funções do Controller
const cursoController = require('../Controllers/cursoController.js');

// ============================================================
// DEFINIÇÃO DAS ROTAS
// ============================================================

// GET /clientes - Listar todos os clientes
router.get('/', cursoController.listarTodos);


// GET /clientes/:id - Buscar cliente específico por ID
router.get('/:id', cursoController.buscarPorId);

// POST /clientes - Criar novo cliente
router.post('/', cursoController.criar);

// PUT /clientes/:id - Atualizar cliente completo
router.put('/:id', cursoController.atualizar);

// DELETE /clientes/:id - Deletar cliente
router.delete('/:id', cursoController.deletar);

// ============================================================
// EXPORTAR O ROUTER
// ============================================================
module.exports = router;
