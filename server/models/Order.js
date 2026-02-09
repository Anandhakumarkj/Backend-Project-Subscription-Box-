const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: {
    id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    name: String,
    email: String,
  },
  boxType: String,
  boxName: String,
  orderDetails: Object, // stores form fields (address, plan, etc)
  orderedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Order', orderSchema);
