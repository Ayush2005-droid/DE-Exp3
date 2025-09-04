const express = require('express');
const router = express.Router();
const customerController = require('../controller/customerController');

router.post('/', customerController.createCustomer);
router.get('/', customerController.getAllCustomers);
router.put('/:id', customerController.updateCustomerById);
router.delete('/:id', customerController.deleteCustomerById);

module.exports = router;
