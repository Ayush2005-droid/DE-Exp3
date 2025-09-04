const express = require('express');
const router = express.Router();
const productController = require('../controller/productController');

router.post('/', productController.createProduct);
router.get('/', productController.getAllProducts);
router.put('/:code', productController.updateProductByCode);
router.delete('/:code', productController.deleteProductByCode);

module.exports = router;
