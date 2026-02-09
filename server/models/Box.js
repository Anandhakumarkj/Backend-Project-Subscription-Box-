const mongoose = require('mongoose');

const boxSchema = new mongoose.Schema({
  type: { type: String, unique: true, required: true },
  emoji: String,
  title: String,
  desc: String,
  price: String,
  gradient: String,
  items: [
    {
      name: String,
      description: String,
      category: String,
    }
  ],
});

module.exports = mongoose.model('Box', boxSchema);