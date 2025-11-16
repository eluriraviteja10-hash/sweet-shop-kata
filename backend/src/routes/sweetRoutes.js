const express = require('express');
const router = express.Router();

const {
  getAllSweets,
  createSweet,
  purchaseSweet
} = require('../controllers/sweetController');

const { requireAuth, requireAdmin } = require('../middleware/authMiddleware');

// GET all sweets
router.get('/', requireAuth, getAllSweets);

// CREATE sweet (admin only)
router.post('/', requireAuth, requireAdmin, createSweet);

// PURCHASE
router.post('/:id/purchase', requireAuth, purchaseSweet);

module.exports = router;
