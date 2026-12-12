const Product = require('../models/Product');

// Helper: features array ba stringified JSON parse kora
const parseFeatures = (features) => {
  if (!features) return [];
  try {
    const parsed = JSON.parse(features);
    return Array.isArray(parsed) ? parsed : [parsed];
  } catch (e) {
    return Array.isArray(features) ? features : [features];
  }
};

// GET all products (Public)
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find().populate('category', 'name').sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// GET products by category ID (Public)
exports.getProductsByCategory = async (req, res) => {
  try {
    const products = await Product.find({ category: req.params.categoryId }).populate('category', 'name');
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// CREATE product (Protected)
exports.createProduct = async (req, res) => {
  try {
    const { name, category, description, stock, features } = req.body;
    
    let imageUrls = [];
    if (req.files?.imageUrls && req.files.imageUrls.length > 0) {
      imageUrls = req.files.imageUrls.map(file => file.path);
    }

    // Uploaded PDF file path nibe, athoba direct PDF URL paste korle sheta nibe
    let pdfUrl = req.body.pdfUrl || '';
    if (req.files?.pdf && req.files.pdf.length > 0) {
      pdfUrl = req.files.pdf[0].path;
    }

    const newProduct = new Product({
      name,
      category,
      description,
      stock,
      features: parseFeatures(features),
      imageUrls,
      pdfUrl
    });

    await newProduct.save();
    res.status(201).json({ success: true, message: 'Product created', data: newProduct });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// UPDATE product (Protected)
exports.updateProduct = async (req, res) => {
  try {
    const { name, category, description, stock, features } = req.body;
    
    const updateData = { name, category, description };
    if (typeof stock !== 'undefined') updateData.stock = stock;
    if (typeof features !== 'undefined') updateData.features = parseFeatures(features);

    // Jodi notun image upload hoy, tahole ager gulo replace kore dibe
    if (req.files?.imageUrls && req.files.imageUrls.length > 0) {
      updateData.imageUrls = req.files.imageUrls.map(file => file.path);
    }

    // Jodi notun PDF file upload hoy ba text field theke pdfUrl pathano hoy
    if (req.files?.pdf && req.files.pdf.length > 0) {
      updateData.pdfUrl = req.files.pdf[0].path;
    } else if (typeof req.body.pdfUrl !== 'undefined') {
      updateData.pdfUrl = req.body.pdfUrl;
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id, 
      updateData, 
      { new: true }
    ).populate('category', 'name');

    res.status(200).json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// DELETE product (Protected)
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(200).json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get Single Product by ID
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('category');
    
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    
    res.status(200).json({ success: true, data: product });
  } catch (error) {
    console.error("Error fetching single product:", error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};