const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Subscription = require('../models/Subscription');

// Create order
router.post('/', async (req, res) => {
  try {
    const { items, shippingInfo, totalPrice } = req.body;
    
    const order = new Order({
      user: req.user.id,
      items,
      shippingInfo,
      totalPrice
    });

    await order.save();
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user orders
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
