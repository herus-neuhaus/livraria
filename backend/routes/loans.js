const express = require('express');
const router = express.Router();
const { getPool, sql } = require('../config/database');

// GET /api/loans - Listar todos os empréstimos
router.get('/', async (req, res, next) => {
  try {
    const pool = await getPool();
    const result = await pool.request().query(`
      SELECT e.*, l.titulo as livro_titulo, c.nome as cliente_nome
      FROM Emprestimos e
      INNER JOIN Livros l ON e.livro_id = l.id
      INNER JOIN Clientes c ON e.cliente_id = c.id
      ORDER BY e.dataEmprestimo DESC
    `);
    res.json(result.recordset);
  } catch (err) {
    next(err);
  }
});

// POST /api/loans - Criar novo empréstimo
router.post('/', async (req, res, next) => {
  try {
    const { livro_id, cliente_id, dataEmprestimo, dataDevolucaoPrevista } = req.body;
    const pool = await getPool();
    
    // Verificar se o livro está disponível
    const livroResult = await pool.request()
      .input('livro_id', sql.Int, livro_id)
      .query('SELECT disponivel, quantidade FROM Livros WHERE id = @livro_id');
    
    if (livroResult.recordset.length === 0) {
      return res.status(404).json({ error: 'Livro não encontrado' });
    }
    
    const livro = livroResult.recordset[0];
    if (!livro.disponivel || livro.quantidade <= 0) {
      return res.status(400).json({ error: 'Livro não disponível para empréstimo' });
    }
    
    // Criar empréstimo
    const result = await pool.request()
      .input('livro_id', sql.Int, livro_id)
      .input('cliente_id', sql.Int, cliente_id)
      .input('dataEmprestimo', sql.Date, dataEmprestimo || new Date())
      .input('dataDevolucaoPrevista', sql.Date, dataDevolucaoPrevista)
      .query(`
        INSERT INTO Emprestimos (livro_id, cliente_id, dataEmprestimo, dataDevolucaoPrevista, devolvido)
        OUTPUT INSERTED.*
        VALUES (@livro_id, @cliente_id, @dataEmprestimo, @dataDevolucaoPrevista, 0)
      `);
    
    // Atualizar quantidade do livro
    await pool.request()
      .input('livro_id', sql.Int, livro_id)
      .query('UPDATE Livros SET quantidade = quantidade - 1 WHERE id = @livro_id');
    
    res.status(201).json(result.recordset[0]);
  } catch (err) {
    next(err);
  }
});

// POST /api/loans/:id/return - Devolver empréstimo
router.post('/:id/return', async (req, res, next) => {
  try {
    const { id } = req.params;
    const pool = await getPool();
    
    // Buscar empréstimo
    const emprestimoResult = await pool.request()
      .input('id', sql.Int, id)
      .query('SELECT * FROM Emprestimos WHERE id = @id');
    
    if (emprestimoResult.recordset.length === 0) {
      return res.status(404).json({ error: 'Empréstimo não encontrado' });
    }
    
    const emprestimo = emprestimoResult.recordset[0];
    
    if (emprestimo.devolvido) {
      return res.status(400).json({ error: 'Empréstimo já devolvido' });
    }
    
    // Atualizar empréstimo
    const result = await pool.request()
      .input('id', sql.Int, id)
      .input('dataDevolucaoReal', sql.Date, new Date())
      .query(`
        UPDATE Emprestimos 
        SET devolvido = 1, dataDevolucaoReal = @dataDevolucaoReal
        OUTPUT INSERTED.*
        WHERE id = @id
      `);
    
    // Atualizar quantidade do livro
    await pool.request()
      .input('livro_id', sql.Int, emprestimo.livro_id)
      .query('UPDATE Livros SET quantidade = quantidade + 1 WHERE id = @livro_id');
    
    res.json(result.recordset[0]);
  } catch (err) {
    next(err);
  }
});

module.exports = router;