// Add this to server/routes/adminRoutes.js or create server/routes/boxesRoutes.js
const express = require('express');
const router = express.Router();
const Box = require('../models/Box');

// Public: Get all boxes
router.get('/boxes', async (req, res) => {
  try {
    const boxes = await Box.find({});
    res.json(boxes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;