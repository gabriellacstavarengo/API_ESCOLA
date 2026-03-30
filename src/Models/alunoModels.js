// Importar o pool de conexões do PostgreSQL
const pool = require('../config/database');

// ============================================================
// FUNÇÃO: listarTodos
// DESCRIÇÃO: Retorna todos os aluno do banco
// RETORNO: Promise com array de aluno
// ============================================================
// pool.query() já retorna uma Promise automaticamente!
// Não precisamos criar new Promise como fizemos no SQLite
async function listarTodos() {
  // PostgreSQL: a query retorna um objeto 'result'
  const result = await pool.query(
    'SELECT * FROM aluno ORDER BY rm'
  );
 
  // Os dados ficam em result.rows
  return result.rows;
}

// ============================================================
// FUNÇÃO: buscarPorrm
// DESCRIÇÃO: Busca um produto específico
// PARÂMETRO: rm (número)
// RETORNO: Promise com o produto ou undefined
// ============================================================
async function buscarPorRm(rm) {
  // PostgreSQL usa $1, $2, $3... como placeholders
  // (SQLite usava ? ? ?)
  const result = await pool.query(
    'SELECT * FROM aluno WHERE rm = $1',
    [rm]  // O array com os valores dos placeholders
  );
 
  // Retorna o primeiro resultado (ou undefined se não achar)
  return result.rows[0];
}

// ============================================================
// FUNÇÃO: criar
// DESCRIÇÃO: Insere um novo produto no banco
// PARÂMETRO: dados (objeto)
// RETORNO: Promise com o produto criado (incluindo o rm)
// ============================================================
async function criar(dados) {
  const { nome, email, tel, turmaid } = dados;
 
  // RETURNING * é um recurso do PostgreSQL que retorna
  // o registro inserrmo automaticamente!
  const sql = `
    INSERT INTO aluno (nome, email, tel, turmaid )
    VALUES ($1, $2, $3, $4)
    RETURNING *
  `;
 
  // Executar a query com os valores
  const result = await pool.query(
    sql,
    [ nome, email, tel, turmaid ]
  );
 
  // O produto inserrmo com o rm gerado pelo banco
  return result.rows[0];
}

// ============================================================
// FUNÇÃO: atualizar
// DESCRIÇÃO: Atualiza todos os dados de um produto
// PARÂMETROS: rm, dados
// RETORNO: Promise com produto atualizado ou null
// ============================================================
async function atualizar(rm, dados) {
  const { nome, email, tel, turmaid } = dados;
 
  // UPDATE com RETURNING * também retorna o registro atualizado
  const sql = `
    UPDATE aluno
    SET nome = $1, email = $2, tel = $3, turmaid = $4
    WHERE rm = $5
    RETURNING *
  `;
 
  const result = await pool.query(
    sql,
    [ nome, email,tel,turmaid, rm ]
  );
 
  // Se não atualizou nenhuma linha, retorna null
  return result.rows[0] || null;
}

// ============================================================
// FUNÇÃO: deletar
// DESCRIÇÃO: Remove um produto do banco
// PARÂMETRO: rm (número)
// RETORNO: Promise com true/false
// ============================================================
async function deletar(rm) {
  const result = await pool.query(
    'DELETE FROM aluno WHERE rm = $1',
    [rm]
  );
 
  // rowCount indica quantas linhas foram afetadas
  // Se for > 0, significa que deletou algo
  return result.rowCount > 0;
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