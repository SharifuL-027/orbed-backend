const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');
const path = require('path');

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Setup Storage for Multer (Product Images, Product Datasheet PDFs & Career CVs)
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: async (req, file) => {
    const cleanBaseName = path.parse(file.originalname).name.replace(/[^a-zA-Z0-9-_]/g, '_');
    const uniqueId = `${Date.now()}-${Math.round(Math.random() * 1e5)}-${cleanBaseName}`;

    // 1. Product Datasheet PDF (Browser-e direct open howar jonno resource_type: 'auto' + format: 'pdf')
    if (file.fieldname === 'pdf' && file.mimetype === 'application/pdf') {
      return {
        folder: 'orbed-energy/datasheets',
        resource_type: 'auto',
        format: 'pdf',
        public_id: uniqueId,
      };
    }

    // 2. Career CV (PDF, DOC ba DOCX)
    if (
      file.mimetype === 'application/pdf' || 
      file.mimetype.includes('officedocument') || 
      file.mimetype.includes('msword')
    ) {
      return {
        folder: 'orbed-energy/cv',
        resource_type: 'raw',
        public_id: `${uniqueId}${path.extname(file.originalname)}`,
      };
    }
    
    // 3. Product Images (Single ba Multiple)
    return {
      folder: 'orbed-energy/products',
      allowed_formats: ['jpg', 'png', 'jpeg', 'webp'],
      resource_type: 'image',
      public_id: uniqueId,
    };
  },
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB max per file
  },
});

module.exports = { cloudinary, upload };