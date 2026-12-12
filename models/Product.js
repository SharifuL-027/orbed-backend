const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
  description: { type: String },
  stock: { type: String },
  imageUrls: [{ type: String }],
  features: { type: [String], default: [] },
  pdfUrl: { type: String, default: '' } // Datasheet PDF URL
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);