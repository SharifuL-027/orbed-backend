const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      default: 'Solar Insights', // e.g., Solar Insights, EPC Engineering, Industry News, Sustainability
      trim: true,
    },
    author: {
      type: String,
      default: 'Orbed Engineering Team',
      trim: true,
    },
    readTime: {
      type: String,
      default: '4 min read',
    },
    excerpt: {
      type: String,
      required: true,
      trim: true,
    },
    content: {
      type: String,
      required: true,
    },
    coverImage: {
      type: String,
      required: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Blog', blogSchema);