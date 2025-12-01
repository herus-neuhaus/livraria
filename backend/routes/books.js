const express = require('express');
const router = express.Router();
const { getPool, sql } = require('../config/database');

// GET /api/books - Listar todos os livros
router.get('/', async (req, res, next) => {
  try {
    const pool = await getPool();
    const result = await pool.request().query(`
      SELECT * FROM Livros ORDER BY id DESC
    `);
    res.json(result.recordset);
  } catch (err) {
    next(err);
  }
});

// POST /api/books - Criar novo livro
router.post('/', async (req, res, next) => {
  try {
    const { titulo, autor, isbn, anoPublicacao, quantidade, disponivel } = req.body;
    const pool = await getPool();
    
    const result = await pool.request()
      .input('titulo', sql.VarChar, titulo)
      .input('autor', sql.VarChar, autor)
      .input('isbn', sql.VarChar, isbn)
      .input('anoPublicacao', sql.Int, anoPublicacao)
      .input('quantidade', sql.Int, quantidade)
      .input('disponivel', sql.Bit, disponivel !== undefined ? disponivel : true)
      .query(`
        INSERT INTO Livros (titulo, autor, isbn, anoPublicacao, quantidade, disponivel)
        OUTPUT INSERTED.*
        VALUES (@titulo, @autor, @isbn, @anoPublicacao, @quantidade, @disponivel)
      `);
    
    res.status(201).json(result.recordset[0]);
  } catch (err) {
    next(err);
  }
});

// PUT /api/books/:id - Atualizar livro
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { titulo, autor, isbn, anoPublicacao, quantidade, disponivel } = req.body;
    const pool = await getPool();
    
    const result = await pool.request()
      .input('id', sql.Int, id)
      .input('titulo', sql.VarChar, titulo)
      .input('autor', sql.VarChar, autor)
      .input('isbn', sql.VarChar, isbn)
      .input('anoPublicacao', sql.Int, anoPublicacao)
      .input('quantidade', sql.Int, quantidade)
      .input('disponivel', sql.Bit, disponivel)
      .query(`
        UPDATE Livros 
        SET titulo = @titulo, autor = @autor, isbn = @isbn, 
            anoPublicacao = @anoPublicacao, quantidade = @quantidade, 
            disponivel = @disponivel
        OUTPUT INSERTED.*
        WHERE id = @id
      `);
    
    if (result.recordset.length === 0) {
      return res.status(404).json({ error: 'Livro não encontrado' });
    }
    
    res.json(result.recordset[0]);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/books/:id - Excluir livro
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const pool = await getPool();
    
    const result = await pool.request()
      .input('id', sql.Int, id)
      .query('DELETE FROM Livros WHERE id = @id');
    
    if (result.rowsAffected[0] === 0) {
      return res.status(404).json({ error: 'Livro não encontrado' });
    }
    
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

module.exports = router;