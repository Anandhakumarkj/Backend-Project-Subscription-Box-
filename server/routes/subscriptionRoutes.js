const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Subscription = require('../models/Subscription');

// POST /api/subscriptions - Create new subscription
router.post(
  '/',
  [
    body('firstName').notEmpty().trim().escape(),
    body('lastName').notEmpty().trim().escape(),
    body('email').isEmail().normalizeEmail(),
    body('phone').isMobilePhone(),
    body('address').notEmpty().trim().escape(),
    body('plan').isIn(['monthly', 'quarterly', 'annual']),
    body('boxType').notEmpty().trim().escape()
  ],
  async (req, res) => {
    // Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        errors: errors.array(),
        required: {
          firstName: 'string',
          lastName: 'string',
          email: 'valid email',
          phone: 'valid phone number',
          address: 'string',
          plan: 'monthly|quarterly|annual',
          boxType: 'string'
        }
      });
    }

    try {
      const { firstName, lastName, email, phone, address, plan, preferences, boxType } = req.body;
      
      // Check for existing subscription
      const existingSub = await Subscription.findOne({ email });
      if (existingSub) {
        return res.status(409).json({ 
          error: 'Subscription already exists for this email' 
        });
      }

      // Create and save subscription
      const subscription = new Subscription({
        firstName,
        lastName,
        email,
        phone,
        address,
        plan,
        preferences: preferences || '',
        boxType
      });

      await subscription.save();
      
      res.status(201).json({ 
        message: 'Subscription created successfully',
        subscriptionId: subscription._id 
      });
    } catch (error) {
      console.error('Subscription error:', error);
      res.status(500).json({ 
        error: 'Subscription creation failed',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }
);

// GET /api/subscriptions - Get all subscriptions (example)
router.get('/', async (req, res) => {
  try {
    const subscriptions = await Subscription.find();
    res.json(subscriptions);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch subscriptions' });
  }
});

module.exports = router;