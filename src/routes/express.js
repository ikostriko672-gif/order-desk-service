const express = require('express');
const config = require('../config');
const db = require('../db');

const router = express.Router();

// POST /orders/:id/express - ship an order with the express carrier
router.post('/orders/:id/express', async (req, res) => {
  res.status(201).json(await db.shipments.create({ order: req.params.id, carrier: config.expressCarrier }));
});

module.exports = router;
