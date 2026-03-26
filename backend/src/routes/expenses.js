const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const {
  getExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
} = require('../controllers/expenseController');

// GET /api/expenses
router.get('/', authMiddleware, getExpenses);

// POST /api/expenses
router.post('/', authMiddleware, createExpense);

// PUT /api/expenses/:id
router.put('/:id', authMiddleware, updateExpense);

// DELETE /api/expenses/:id
router.delete('/:id', authMiddleware, deleteExpense);

module.exports = router;
