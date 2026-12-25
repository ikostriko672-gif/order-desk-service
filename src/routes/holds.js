const express = require('express');
const config = require('../config');
const db = require('../db');

const router = express.Router();

// POST /orders/:id/hold - keep an order reserved until it is paid
router.post('/orders/:id/hold', async (req, res) => {
  const { hours } = req.body;
  if (!hours) return res.status(400).json({ error: 'hours is required' });
  if (hours > config.holdHoursMax) return res.status(400).json({ error: 'too many hours' });
  res.status(201).json(await db.holds.create({ order: req.params.id, hours }));
});

module.exports = router;
