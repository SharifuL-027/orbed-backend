require('dotenv').config(); // Env theke sob data load korbe
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Route file gulo import kora
const authRoutes = require('./routes/authRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const productRoutes = require('./routes/productRoutes');
const careerRoutes = require('./routes/careerRoutes');
const contactRoutes = require('./routes/contactRoutes');
const jobRoutes = require('./routes/jobRoutes');
const galleryRoutes = require('./routes/galleryRoutes');
const blogRoutes = require('./routes/blogRoutes');

// --- Body Parser Middlewares (Increased limit to 50MB) ---
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// CORS Setup
const corsOptions = {
  origin: [
    'http://localhost:5173',
    'https://orbedenergy.com',
    'https://www.orbedenergy.com'
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
};
app.use(cors(corsOptions));

// API Routes setup
app.use('/api/auth', authRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/careers', careerRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/uploads', express.static('uploads'));
app.use('/api/jobs', jobRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/blogs', blogRoutes);

// Global Error Handler (Multer / Payload Too Large errors handle korar jonno)
app.use((err, req, res, next) => {
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ message: 'Payload too large. Max allowed size is 50MB.' });
  }
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({ message: 'File size is too large. Please upload smaller images.' });
  }
  console.error('Server Error:', err);
  res.status(err.status || 500).json({ message: err.message || 'Internal Server Error' });
});

// MongoDB Connection & Server Start
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully");
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB Connection Failed:", err.message);
  });