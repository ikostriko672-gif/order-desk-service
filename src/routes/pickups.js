const express = require('express');
const db = require('../db');

const router = express.Router();

// POST /pickups - have a pallet picked up
router.post('/pickups', async (req, res) => {
  const { order_id, pallets } = req.body;
  if (!order_id) return res.status(400).json({ error: 'order_id is required' });
  res.status(201).json(await db.pickups.create({ order_id, pallets }));
});

module.exports = router;
