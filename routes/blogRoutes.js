const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Blog = require('../models/Blog');

const uploadDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `blog-${uniqueSuffix}${path.extname(file.originalname)}`);
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB max
  },
});

// GET all blogs
router.get('/', async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.status(200).json(blogs);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch blogs', error: error.message });
  }
});

// POST create new blog (Admin)
router.post('/', upload.single('coverImage'), async (req, res) => {
  try {
    const { title, category, author, readTime, excerpt, content, isFeatured } = req.body;
    let coverImage = req.body.coverImage || '';

    if (req.file) {
      coverImage = `/api/uploads/${req.file.filename}`;
    }

    if (!coverImage) {
      return res.status(400).json({ message: 'Cover image is required' });
    }

    const newBlog = new Blog({
      title,
      category: category || 'Solar Insights',
      author: author || 'Orbed Engineering Team',
      readTime: readTime || '4 min read',
      excerpt,
      content,
      coverImage,
      isFeatured: isFeatured === 'true' || isFeatured === true,
    });

    const saved = await newBlog.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(400).json({ message: 'Failed to publish blog', error: error.message });
  }
});

// PUT update blog or toggle featured (Admin)
router.put('/:id', upload.single('coverImage'), async (req, res) => {
  try {
    const updateData = { ...req.body };
    if (req.file) {
      updateData.coverImage = `/api/uploads/${req.file.filename}`;
    }
    if (typeof updateData.isFeatured !== 'undefined') {
      updateData.isFeatured = updateData.isFeatured === 'true' || updateData.isFeatured === true;
    }

    const updated = await Blog.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!updated) return res.status(404).json({ message: 'Blog not found' });
    res.status(200).json(updated);
  } catch (error) {
    res.status(400).json({ message: 'Failed to update blog', error: error.message });
  }
});

// DELETE blog (Admin)
router.delete('/:id', async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });

    if (blog.coverImage && blog.coverImage.startsWith('/api/uploads/')) {
      const filePath = path.join(uploadDir, path.basename(blog.coverImage));
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    await Blog.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Blog deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete blog', error: error.message });
  }
});

// Multer specific error handler
router.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    return res.status(413).json({ message: `Upload Error: ${err.message}` });
  }
  next(err);
});

module.exports = router;