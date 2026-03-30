// Importar as funções do Model
const alunoModels = require('../Models/alunoModels');

// ============================================================
// FUNÇÃO: listarTodos (ASSÍNCRONA)
// ROTA: GET /aluno
// DESCRIÇÃO: Lista todos os aluno do banco de dados
// ============================================================
async function listarTodos(req, res) {
  try {
    const aluno = await alunoModels.listarTodos();
    res.status(200).json(aluno);
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao listar aluno',
      erro: erro.message
    });
  }
}

// ============================================================
// FUNÇÃO: buscarPorrm (ASSÍNCRONA)
// ROTA: GET /aluno/:rm
// ============================================================
async function buscarPorRm(req, res) {
  try {
    const rm = parseInt(req.params.rm);
   
    if (isNaN(rm)) {
      return res.status(400).json({
        mensagem: 'rm inválido'
      });
    }
   
    const alunos = await alunoModels.buscarPorRm(rm);
   
    if (alunos) {
      res.status(200).json(alunos);
    } else {
      res.status(404).json({
        mensagem: `alunos ${rm} não encontrado`
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao buscar alunos',
      erro: erro.message
    });
  }
}

// ============================================================
// FUNÇÃO: criar (ASSÍNCRONA)
// ROTA: POST /aluno
// ============================================================
async function criar(req, res) {
  try {
    const { nome, email, tel, turmaid } = req.body;
   
    // Valrmações
    if (!nome || !email || !tel || !turmaid) {
      return res.status(400).json({
        mensagem: 'Todos os campos são obrigatórios'
      });
    }
   
    const novoalunos = await alunoModels.criar({
      nome,
      email,
      tel,
      turmaid
    });
   
    res.status(201).json(novoalunos);
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao criar aluno',
      erro: erro.message
    });
  }
}

// ============================================================
// FUNÇÃO: atualizar (ASSÍNCRONA)
// ROTA: PUT /aluno/:rm
// ============================================================
async function atualizar(req, res) {
  try {
    const rm = parseInt(req.params.rm);
    const { nome, email, tel, turmaid } = req.body;
   
    if (isNaN(rm)) {
      return res.status(400).json({
        mensagem: 'rm inválido'
      });
    }
   
    if (!nome || !email || !tel || !turmaid) {
      return res.status(400).json({
        mensagem: 'Todos os campos são obrigatórios'
      });
    }
   
    const alunosAtualizado = await alunoModels.atualizar(rm, {
      nome,
      email,
      tel,
      turmaid
    });
   
    if (alunosAtualizado) {
      res.status(200).json(alunosAtualizado);
    } else {
      res.status(404).json({
        mensagem: `alunos ${rm} não encontrado`
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao atualizar alunos',
      erro: erro.message
    });
  }
}

// ============================================================
// FUNÇÃO: deletar (ASSÍNCRONA)
// ROTA: DELETE /aluno/:rm
// ============================================================
async function deletar(req, res) {
  try {
    const rm = parseInt(req.params.rm);
   
    if (isNaN(rm)) {
      return res.status(400).json({
        mensagem: 'rm inválido'
      });
    }
   
    const deletado = await alunoModels.deletar(rm);
   
    if (deletado) {
      res.status(200).json({
        mensagem: `alunos ${rm} removido com sucesso`
      });
    } else {
      res.status(404).json({
        mensagem: `alunos ${rm} não encontrado`
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao deletar alunos',
      erro: erro.message
    });
  }
}

// ============================================================
// EXPORTAR TODAS AS FUNÇÕES
// ============================================================
module.exports = {
  listarTodos,
  buscarPorRm,
  criar,
  atualizar,
  deletar,
};
