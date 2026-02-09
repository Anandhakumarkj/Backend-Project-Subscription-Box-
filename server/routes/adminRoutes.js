const express = require('express');
const router = express.Router();
const adminMiddleware = require('../middleware/admin');
const Order = require('../models/Order');
const Box = require('../models/Box');

// Get all orders (admin only)
router.get('/orders', adminMiddleware, async (req, res) => {
  try {
    const orders = await Order.find({});
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add a new box (admin only)
router.post('/boxes', adminMiddleware, async (req, res) => {
  try {
    const box = new Box(req.body);
    await box.save();
    res.status(201).json(box);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete a box by type (admin only)
router.delete('/boxes/:type', adminMiddleware, async (req, res) => {
  try {
    const box = await Box.findOneAndDelete({ type: req.params.type });
    if (!box) return res.status(404).json({ message: 'Box not found' });
    res.json({ message: 'Box deleted', box });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;