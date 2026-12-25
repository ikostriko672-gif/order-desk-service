const express = require('express');
const db = require('../db');

const router = express.Router();

// GET /orders - newest first
router.get('/orders', async (req, res) => {
  res.json((await db.orders.all()).slice().reverse());
});

// POST /orders
router.post('/orders', async (req, res) => {
  const { sku, quantity } = req.body;
  res.status(201).json(await db.orders.create({ sku, quantity }));
});

module.exports = router;
