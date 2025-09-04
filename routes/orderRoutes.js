const express = require('express');
const router = express.Router();
const orderController = require('../controller/orderController');

router.post('/', orderController.createOrder);
router.get('/', orderController.getAllOrders);
router.put('/:orderId', orderController.updateOrderByOrderId);
router.delete('/:orderId', orderController.deleteOrderByOrderId);

module.exports = router;
