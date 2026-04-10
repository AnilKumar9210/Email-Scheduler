import cloudinary from '../Config/Cloudinary.js';
import express from 'express';
import multer from 'multer';
import { CloudinaryStorage } from 'multer-storage-cloudinary';

const router = express.Router();

const ALLOWED_FORMATS = {
  image: ['jpg', 'jpeg', 'png', 'gif', 'webp'],
  video: ['mp4', 'mov', 'avi', 'mkv', 'webm'],
  raw:   ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'txt'],
};

// Detect resource type from mimetype
function getResourceType(mimetype) {
  if (mimetype.startsWith('image/')) return 'image';
  if (mimetype.startsWith('video/')) return 'video';
  return 'raw'; // Cloudinary calls documents "raw"
}

const storage = new CloudinaryStorage({
  cloudinary,
  params: async (req, file) => {
    const resourceType = getResourceType(file.mimetype);
    return {
      folder: `email-attachments/${resourceType}s`,
      resource_type: resourceType,
      allowed_formats: ALLOWED_FORMATS[resourceType],
      ...(resourceType === 'image' && {
        transformation: [{ quality: 'auto', fetch_format: 'auto' }],
      }),
    };
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 100 * 1024 * 1024 }, // 100MB max
  fileFilter: (req, file, cb) => {
    const resourceType = getResourceType(file.mimetype);
    const allAllowed = Object.values(ALLOWED_FORMATS).flat();
    const ext = file.originalname.split('.').pop().toLowerCase();
    if (allAllowed.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error(`File type .${ext} is not supported`));
    }
  },
});

router.post('/upload', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

  const resourceType = getResourceType(req.file.mimetype);

  res.json({
    url:          req.file.path,
    public_id:    req.file.filename,
    resource_type: resourceType,
    original_name: req.file.originalname,
    size:         req.file.size,
  });
});

// Error handler for multer
router.use((err, req, res, next) => {
  res.status(400).json({ error: err.message });
});

export default router;