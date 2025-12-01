const express = require('express');
const router = express.Router();
const { getPool, sql } = require('../config/database');

// GET /api/clients - Listar todos os clientes
router.get('/', async (req, res, next) => {
  try {
    const pool = await getPool();
    const result = await pool.request().query(`
      SELECT * FROM Clientes ORDER BY id DESC
    `);
    res.json(result.recordset);
  } catch (err) {
    next(err);
  }
});

// POST /api/clients - Criar novo cliente
router.post('/', async (req, res, next) => {
  try {
    const { nome, email, telefone, endereco } = req.body;
    const pool = await getPool();
    
    const result = await pool.request()
      .input('nome', sql.VarChar, nome)
      .input('email', sql.VarChar, email)
      .input('telefone', sql.VarChar, telefone)
      .input('endereco', sql.VarChar, endereco)
      .query(`
        INSERT INTO Clientes (nome, email, telefone, endereco)
        OUTPUT INSERTED.*
        VALUES (@nome, @email, @telefone, @endereco)
      `);
    
    res.status(201).json(result.recordset[0]);
  } catch (err) {
    next(err);
  }
});

// PUT /api/clients/:id - Atualizar cliente
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { nome, email, telefone, endereco } = req.body;
    const pool = await getPool();
    
    const result = await pool.request()
      .input('id', sql.Int, id)
      .input('nome', sql.VarChar, nome)
      .input('email', sql.VarChar, email)
      .input('telefone', sql.VarChar, telefone)
      .input('endereco', sql.VarChar, endereco)
      .query(`
        UPDATE Clientes 
        SET nome = @nome, email = @email, telefone = @telefone, endereco = @endereco
        OUTPUT INSERTED.*
        WHERE id = @id
      `);
    
    if (result.recordset.length === 0) {
      return res.status(404).json({ error: 'Cliente não encontrado' });
    }
    
    res.json(result.recordset[0]);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/clients/:id - Excluir cliente
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const pool = await getPool();
    
    const result = await pool.request()
      .input('id', sql.Int, id)
      .query('DELETE FROM Clientes WHERE id = @id');
    
    if (result.rowsAffected[0] === 0) {
      return res.status(404).json({ error: 'Cliente não encontrado' });
    }
    
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

module.exports = router;