import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';
import path from 'path';

const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
const apiKey = process.env.CLOUDINARY_API_KEY;
const apiSecret = process.env.CLOUDINARY_API_SECRET;

export const isCloudinaryConfigured = Boolean(
  cloudName && cloudName.trim() !== '' &&
  apiKey && apiKey.trim() !== '' &&
  apiSecret && apiSecret.trim() !== ''
);

if (isCloudinaryConfigured) {
  cloudinary.config({
    cloud_name: cloudName.trim(),
    api_key: apiKey.trim(),
    api_secret: apiSecret.trim(),
    secure: true,
  });
  console.log(`[Cloudinary]: Cloudinary SDK configured with cloud_name: "${cloudName.trim()}"`);
} else {
  console.warn(
    '[Storage Notice]: Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in backend/.env for cloud asset storage. Currently using secure local media storage (/uploads/profiles/) with Multer file validation.'
  );
}

export const reportCloudinaryStatus = () => {
  if (isCloudinaryConfigured) {
    console.log(`[Storage]: Cloudinary cloud storage active (Cloud Name: "${cloudName.trim()}")`);
  } else {
    console.warn(
      '[Storage Notice]: Cloudinary credentials (CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET) missing in backend/.env. Using secure local media storage with Multer file validation.'
    );
  }
};

/**
 * Saves a profile image.
 * If Cloudinary is configured, uploads the file to Cloudinary and unlinks the local file.
 * Otherwise, stores the file securely under /uploads/profiles/ on local disk.
 */
export const saveProfileImage = async (file) => {
  if (!file) return { url: '', publicId: '' };

  if (isCloudinaryConfigured) {
    try {
      console.log(`[Cloudinary]: Uploading ${file.filename || file.originalname} to Cloudinary...`);
      const uploadRes = await cloudinary.uploader.upload(file.path, {
        folder: 'bharatverse/profiles',
        transformation: [
          { width: 500, height: 500, crop: 'fill', gravity: 'face' },
          { quality: 'auto', fetch_format: 'auto' },
        ],
      });

      // Safely delete temp disk file after successful Cloudinary upload
      if (file.path && fs.existsSync(file.path)) {
        try {
          fs.unlinkSync(file.path);
        } catch (_unlinkErr) {}
      }

      return {
        url: uploadRes.secure_url,
        publicId: uploadRes.public_id,
      };
    } catch (uploadErr) {
      console.error('[Cloudinary Upload Failed]:', uploadErr.message || uploadErr);
      // Fallback to local file if Cloudinary network upload fails
      return {
        url: `/uploads/profiles/${file.filename}`,
        publicId: '',
      };
    }
  }

  // Local storage mode
  return {
    url: `/uploads/profiles/${file.filename}`,
    publicId: '',
  };
};

/**
 * Deletes a previously stored profile image.
 * Destroys Cloudinary asset if publicId exists, or removes local file from disk.
 */
export const deleteProfileImage = async (publicId, localUrl = '') => {
  try {
    if (isCloudinaryConfigured && publicId) {
      console.log(`[Cloudinary]: Deleting previous asset ${publicId}...`);
      await cloudinary.uploader.destroy(publicId);
      return;
    }

    if (localUrl && localUrl.startsWith('/uploads/profiles/')) {
      const filename = path.basename(localUrl);
      const possiblePaths = [
        path.join(process.cwd(), 'backend', 'uploads', 'profiles', filename),
        path.join(process.cwd(), 'uploads', 'profiles', filename),
      ];

      for (const p of possiblePaths) {
        if (fs.existsSync(p)) {
          try {
            fs.unlinkSync(p);
          } catch (_e) {}
          break;
        }
      }
    }
  } catch (err) {
    console.warn('[Storage Cleanup Notice]: Could not delete previous image:', err.message);
  }
};

export default {
  isCloudinaryConfigured,
  reportCloudinaryStatus,
  saveProfileImage,
  deleteProfileImage,
};
