// Importar as funções do Model
const cursoModels = require('../Models/cursoModels');

// ============================================================
// FUNÇÃO: listarTodos (ASSÍNCRONA)
// ROTA: GET /curso
// DESCRIÇÃO: Lista todos os curso do banco de dados
// ============================================================
async function listarTodos(req, res) {
  try {
    const curso = await cursoModels.listarTodos();
    res.status(200).json(curso);
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao listar curso',
      erro: erro.message
    });
  }
}

// ============================================================
// FUNÇÃO: buscarPorId (ASSÍNCRONA)
// ROTA: GET /curso/:id
// ============================================================
async function buscarPorId(req, res) {
  try {
    const id = parseInt(req.params.id);
   
    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: 'ID inválido'
      });
    }
   
    const cursos = await cursoModels.buscarPorId(id);
   
    if (cursos) {
      res.status(200).json(cursos);
    } else {
      res.status(404).json({
        mensagem: `cursos ${id} não encontrado`
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao buscar cursos',
      erro: erro.message
    });
  }
}

// ============================================================
// FUNÇÃO: criar (ASSÍNCRONA)
// ROTA: POST /curso
// ============================================================
async function criar(req, res) {
  try {
    const { nomec,dtaber  } = req.body;
   
    // Validações
    if (!nomec || !dtaber) {
      return res.status(400).json({
        mensagem: 'Todos os campos são obrigatórios'
      });
    }
   
    const novocursos = await cursoModels.criar({
      nomec,
      dtaber
    });
   
    res.status(201).json(novocursos);
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao criar curso',
      erro: erro.message
    });
  }
}

// ============================================================
// FUNÇÃO: atualizar (ASSÍNCRONA)
// ROTA: PUT /curso/:id
// ============================================================
async function atualizar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const {nomec, dtaber} = req.body;
   
    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: 'ID inválido'
      });
    }
   
    if (!nomec || !dtaber) {
      return res.status(400).json({
        mensagem: 'Todos os campos são obrigatórios'
      });
    }
   
    const cursosAtualizado = await cursoModels.atualizar(id, {
      nomec,
      dtaber
    });
   
    if (cursosAtualizado) {
      res.status(200).json(cursosAtualizado);
    } else {
      res.status(404).json({
        mensagem: `cursos ${id} não encontrado`
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao atualizar cursos',
      erro: erro.message
    });
  }
}

// ============================================================
// FUNÇÃO: deletar (ASSÍNCRONA)
// ROTA: DELETE /curso/:id
// ============================================================
async function deletar(req, res) {
  try {
    const id = parseInt(req.params.id);
   
    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: 'ID inválido'
      });
    }
   
    const deletado = await cursoModels.deletar(id);
   
    if (deletado) {
      res.status(200).json({
        mensagem: `cursos ${id} removido com sucesso`
      });
    } else {
      res.status(404).json({
        mensagem: `cursos ${id} não encontrado`
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao deletar cursos',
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