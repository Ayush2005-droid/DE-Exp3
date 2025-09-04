const mongoose = require('mongoose');

const purchaseSchema = new mongoose.Schema({
  productId: { type: String, ref: 'Product' },
  quantity: Number,
  purchaseDate: Date,
  price: Number
});

const customerSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: String,
  location: String,
  purchaseHistory: [purchaseSchema]
});

module.exports = mongoose.model('Customer', customerSchema);
