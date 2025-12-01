const express = require('express');
const router = express.Router();
const { getPool, sql } = require('../config/database');

// GET /api/dashboard - Dashboard principal
router.get('/', async (req, res, next) => {
  try {
    const pool = await getPool();
    
    const [
      totalLivros,
      totalClientes,
      totalEmprestimos,
      emprestimosAtivos
    ] = await Promise.all([
      pool.request().query('SELECT COUNT(*) as total FROM Livros'),
      pool.request().query('SELECT COUNT(*) as total FROM Clientes'),
      pool.request().query('SELECT COUNT(*) as total FROM Emprestimos'),
      pool.request().query('SELECT COUNT(*) as ativos FROM Emprestimos WHERE devolvido = 0')
    ]);
    
    res.json({
      totalLivros: totalLivros.recordset[0].total,
      totalClientes: totalClientes.recordset[0].total,
      totalEmprestimos: totalEmprestimos.recordset[0].total,
      ativos: emprestimosAtivos.recordset[0].ativos
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/reports/top-books - Relatório de livros mais emprestados
router.get('/top-books', async (req, res, next) => {
  try {
    const pool = await getPool();
    const result = await pool.request().query(`
      SELECT TOP 10 
        l.id, 
        l.titulo, 
        COUNT(e.id) as emprestimos
      FROM Livros l
      LEFT JOIN Emprestimos e ON l.id = e.livro_id
      GROUP BY l.id, l.titulo
      ORDER BY emprestimos DESC
    `);
    res.json(result.recordset);
  } catch (err) {
    next(err);
  }
});

// GET /api/reports/clients-activity - Relatório de atividade dos clientes
router.get('/clients-activity', async (req, res, next) => {
  try {
    const pool = await getPool();
    const result = await pool.request().query(`
      SELECT 
        c.id, 
        c.nome, 
        COUNT(e.id) as emprestimos
      FROM Clientes c
      LEFT JOIN Emprestimos e ON c.id = e.cliente_id
      GROUP BY c.id, c.nome
      ORDER BY emprestimos DESC
    `);
    res.json(result.recordset);
  } catch (err) {
    next(err);
  }
});

module.exports = router;