const express = require('express');
const db = require('../db');

const router = express.Router();
const CARRIER = 'Norrbeck Freight';

// POST /orders/:id/express - ship an order with the express carrier
router.post('/orders/:id/express', async (req, res) => {
  res.status(201).json(await db.shipments.create({ order: req.params.id, carrier: CARRIER }));
});

module.exports = router;
