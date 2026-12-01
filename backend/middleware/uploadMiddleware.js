import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uploadDir = path.join(__dirname, '..', 'uploads', 'profiles');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname).toLowerCase();
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `profile-${uniqueSuffix}${ext}`);
  },
});

const fileFilter = (req, file, cb) => {
  // Allow JPG, JPEG, PNG, WEBP strictly
  const allowedExts = /^\.(jpe?g|png|webp)$/i;
  const allowedMimes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

  const ext = path.extname(file.originalname).toLowerCase();
  const extValid = allowedExts.test(ext);
  const mimeValid = allowedMimes.includes(file.mimetype.toLowerCase());

  if (extValid && mimeValid) {
    cb(null, true);
  } else {
    cb(new Error('Unsupported file format. Please upload a JPG, PNG, or WEBP image.'));
  }
};

export const uploadProfilePhoto = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB maximum
  fileFilter,
});

/**
 * Express middleware wrapper around Multer.
 * Supports multipart field names: 'profilePhoto' and 'photo'.
 * Gracefully returns JSON 400 on file size / format violations instead of crashing.
 * Also seamlessly allows non-multipart JSON requests through to next().
 */
export const handleProfilePhotoUpload = (req, res, next) => {
  // If request is not multipart/form-data, pass to next middleware (e.g. express.json)
  const contentType = req.headers['content-type'] || '';
  if (!contentType.includes('multipart/form-data')) {
    return next();
  }

  const uploadFields = uploadProfilePhoto.fields([
    { name: 'profilePhoto', maxCount: 1 },
    { name: 'photo', maxCount: 1 },
  ]);

  uploadFields(req, res, (err) => {
    if (err) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({
          success: false,
          field: 'profilePhoto',
          message: 'Image size exceeds the 5 MB limit. Please select a smaller file.',
        });
      }
      return res.status(400).json({
        success: false,
        field: 'profilePhoto',
        message: err.message || 'Invalid image file. Please upload a JPG, PNG, or WEBP image under 5 MB.',
      });
    }

    // Attach single file to req.file for downstream controllers
    if (req.files) {
      req.file = req.files['profilePhoto']?.[0] || req.files['photo']?.[0] || null;
    }

    next();
  });
};

export default {
  uploadProfilePhoto,
  handleProfilePhotoUpload,
};
