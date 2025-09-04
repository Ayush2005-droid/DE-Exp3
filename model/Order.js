const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  orderId: { type: String, required: true, unique: true },
  customerId: { type: String, ref: 'Customer' },
  productIds: [String],
  orderDate: Date,
  totalAmount: Number
});

module.exports = mongoose.model('Order', orderSchema);
