const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  description: String,
  price: Number,
  stock: Number,
  ratings: Number
});

module.exports = mongoose.model('Product', productSchema);
