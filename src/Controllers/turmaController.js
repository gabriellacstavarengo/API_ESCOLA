// Importar as funções do Model
const turmaModel = require('../Models/turmaModels');

// ============================================================
// FUNÇÃO: listarTodos (ASSÍNCRONA)
// ROTA: GET /turmas
// DESCRIÇÃO: Lista todos os turmas do banco de dados
// ============================================================
async function listarTodos(req, res) {
  try {
    const turmas = await turmaModels.listarTodos();
    res.status(200).json(turmas);
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao listar turmas',
      erro: erro.message
    });
  }
}

// ============================================================
// FUNÇÃO: buscarPorId (ASSÍNCRONA)
// ROTA: GET /turmas/:id
// ============================================================
async function buscarPorId(req, res) {
  try {
    const id = parseInt(req.params.id);
   
    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: 'ID inválido'
      });
    }
   
    const turma = await turmaModels.buscarPorId(id);
   
    if (turma) {
      res.status(200).json(turma);
    } else {
      res.status(404).json({
        mensagem: `turma ${id} não encontrado`
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao buscar turma',
      erro: erro.message
    });
  }
}

// ============================================================
// FUNÇÃO: criar (ASSÍNCRONA)
// ROTA: POST /turmas
// ============================================================
async function criar(req, res) {
  try {
    const { nomet, qtdalu, cursoid } = req.body;
   
    // Validações
    if (!nomet || !qtdalu || !cursoid) {
      return res.status(400).json({
        mensagem: 'Todos os campos são obrigatórios'
      });
    }
   
    const novoturma = await turmaModels.criar({
      nomet,
      qtdalu,
      cursoid
    });
   
    res.status(201).json(novoturma);
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao criar turma',
      erro: erro.message
    });
  }
}

// ============================================================
// FUNÇÃO: atualizar (ASSÍNCRONA)
// ROTA: PUT /turmas/:id
// ============================================================
async function atualizar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const { nomet, qtdalu, cursoid } = req.body;
   
    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: 'ID inválido'
      });
    }
   
    if (!nomet || !qtdalu || !cursoid) {
      return res.status(400).json({
        mensagem: 'Todos os campos são obrigatórios'
      });
    }
   
    const turmaAtualizado = await turmaModels.atualizar(id, {
      nomet,
      qtdalu,
      cursoid
    });
   
    if (turmaAtualizado) {
      res.status(200).json(turmaAtualizado);
    } else {
      res.status(404).json({
        mensagem: `turma ${id} não encontrado`
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao atualizar turma',
      erro: erro.message
    });
  }
}

// ============================================================
// FUNÇÃO: deletar (ASSÍNCRONA)
// ROTA: DELETE /turmas/:id
// ============================================================
async function deletar(req, res) {
  try {
    const id = parseInt(req.params.id);
   
    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: 'ID inválido'
      });
    }
   
    const deletado = await turmaModels.deletar(id);
   
    if (deletado) {
      res.status(200).json({
        mensagem: `turma ${id} removido com sucesso`
      });
    } else {
      res.status(404).json({
        mensagem: `turma ${id} não encontrado`
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao deletar turma',
      erro: erro.message
    });
  }
}

// ============================================================
// EXPORTAR TODAS AS FUNÇÕES
// ============================================================
module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  deletar,
};