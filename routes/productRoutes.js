const express = require('express');
const { verifyToken } = require('../middleware/authMiddleware');
const { upload } = require('../config/cloudinary');
const { 
  getProducts, 
  getProductsByCategory,
  getProductById, 
  createProduct, 
  updateProduct, 
  deleteProduct 
} = require('../controllers/productController');

const router = express.Router();

const productUpload = upload.fields([
  { name: 'imageUrls', maxCount: 5 },
  { name: 'pdf', maxCount: 1 }
]);

// GET all products (Public)
router.get('/', getProducts);

// GET products by category ID (Public)
router.get('/category/:categoryId', getProductsByCategory);
router.get('/:id', getProductById);

// CREATE product (Protected) - Images + Datasheet PDF
router.post('/', verifyToken, productUpload, createProduct);

// UPDATE product (Protected) - Images + Datasheet PDF
router.put('/:id', verifyToken, productUpload, updateProduct);

// DELETE product (Protected)
router.delete('/:id', verifyToken, deleteProduct);

module.exports = router;