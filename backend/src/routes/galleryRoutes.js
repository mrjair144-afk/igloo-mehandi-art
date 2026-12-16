
const express = require('express');
const multer = require('multer');

const verifyAdmin = require('../middleware/verifyAdmin');
const supabase = require('../config/supabase');
const { db } = require('../config/firebase');
const { FieldValue } = require('firebase-admin/firestore');

const router = express.Router();

const BUCKET = 'gallery';

// Image upload configuration
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024,
    files: 2,
  },
  fileFilter: (req, file, cb) => {
    const allowed = [
      'image/jpeg',
      'image/png',
      'image/webp',
    ];

    if (!allowed.includes(file.mimetype)) {
      return cb(
        new Error('Only JPG, PNG and WebP images are allowed.')
      );
    }

    cb(null, true);
  },
});

// Upload middleware
const galleryUpload = upload.fields([
  { name: 'full', maxCount: 1 },
  { name: 'thumb', maxCount: 1 },
]);

function handleGalleryUpload(req, res, next) {
  galleryUpload(req, res, (error) => {
    if (error) {
      console.error('Gallery Multer Error:', error);

      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    next();
  });
}

// Admin authentication
router.use(verifyAdmin);

// =====================================
// UPLOAD PHOTO
// =====================================

router.post('/upload', handleGalleryUpload, async (req, res) => {
  let fullPath;
  let thumbPath;

  try {
    const full = req.files?.full?.[0];
    const thumb = req.files?.thumb?.[0];

    if (!full || !thumb) {
      return res.status(400).json({
        success: false,
        message: 'Full image and thumbnail are required.',
      });
    }

    const category = req.body.category;
    const caption = (req.body.caption || '').trim();

    if (
      typeof category !== 'string' ||
      !/^[a-z0-9_-]{1,40}$/i.test(category)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid gallery category.',
      });
    }

    if (caption.length > 80) {
      return res.status(400).json({
        success: false,
        message: 'Caption must be 80 characters or less.',
      });
    }

    const record = db.collection('gallery').doc();

    fullPath = `${record.id}/full.jpg`;
    thumbPath = `${record.id}/thumb.jpg`;

    // Upload full image to Supabase
    console.log('Gallery: uploading full image...');

    const fullResult = await supabase.storage
      .from(BUCKET)
      .upload(fullPath, full.buffer, {
        contentType: full.mimetype,
        cacheControl: '31536000',
        upsert: false,
      });

    if (fullResult.error) {
      throw fullResult.error;
    }

    // Upload thumbnail to Supabase
    console.log('Gallery: uploading thumbnail...');

    const thumbResult = await supabase.storage
      .from(BUCKET)
      .upload(thumbPath, thumb.buffer, {
        contentType: thumb.mimetype,
        cacheControl: '31536000',
        upsert: false,
      });

    if (thumbResult.error) {
      throw thumbResult.error;
    }

    // Generate public image URLs
    const { data: fullPublic } = supabase.storage
      .from(BUCKET)
      .getPublicUrl(fullPath);

    const { data: thumbPublic } = supabase.storage
      .from(BUCKET)
      .getPublicUrl(thumbPath);

    if (!fullPublic?.publicUrl || !thumbPublic?.publicUrl) {
      throw new Error('Unable to generate public image URLs.');
    }

    // Save image details to Firestore
    console.log('Gallery: saving Firestore record...');

    await record.set({
      category,
      caption,
      featured: false,
      url: fullPublic.publicUrl,
      thumbUrl: thumbPublic.publicUrl,
      path: fullPath,
      thumbPath,
      createdAt: FieldValue.serverTimestamp(),
    });

    console.log('Gallery upload successful:', record.id);

    return res.status(201).json({
      success: true,
      message: 'Photo uploaded successfully.',
      photoId: record.id,
    });

  } catch (error) {
    console.error('Gallery upload failed:', error);

    // Remove uploaded files if database save fails
    const cleanup = [];

    if (fullPath) cleanup.push(fullPath);
    if (thumbPath) cleanup.push(thumbPath);

    if (cleanup.length) {
      try {
        const { error: cleanupError } = await supabase.storage
          .from(BUCKET)
          .remove(cleanup);

        if (cleanupError) {
          console.error('Gallery cleanup failed:', cleanupError);
        }
      } catch (cleanupError) {
        console.error('Gallery cleanup exception:', cleanupError);
      }
    }

    return res.status(500).json({
      success: false,
      message: 'Photo upload failed. Check backend logs.',
    });
  }
});

// =====================================
// DELETE PHOTO
// =====================================

router.delete('/:id', async (req, res) => {
  try {
    const photoRef = db.collection('gallery').doc(req.params.id);
    const photoDoc = await photoRef.get();

    if (!photoDoc.exists) {
      return res.status(404).json({
        success: false,
        message: 'Photo not found.',
      });
    }

    const photo = photoDoc.data();

    const paths = [
      photo.path,
      photo.thumbPath,
    ].filter(Boolean);

    if (paths.length) {
      const { error } = await supabase.storage
        .from(BUCKET)
        .remove(paths);

      if (error) {
        throw error;
      }
    }

    await photoRef.delete();

    return res.json({
      success: true,
      message: 'Photo deleted successfully.',
    });

  } catch (error) {
    console.error('Gallery delete failed:', error);

    return res.status(500).json({
      success: false,
      message: 'Photo deletion failed.',
    });
  }
});

// =====================================
// UPDATE FEATURED STATUS
// =====================================

router.patch('/:id/featured', async (req, res) => {
  try {
    if (typeof req.body.featured !== 'boolean') {
      return res.status(400).json({
        success: false,
        message: 'A boolean featured value is required.',
      });
    }

    const photoRef = db.collection('gallery').doc(req.params.id);
    const photoDoc = await photoRef.get();

    if (!photoDoc.exists) {
      return res.status(404).json({
        success: false,
        message: 'Photo not found.',
      });
    }

    await photoRef.update({
      featured: req.body.featured,
    });

    return res.json({
      success: true,
      message: 'Featured status updated.',
    });

  } catch (error) {
    console.error('Featured update failed:', error);

    return res.status(500).json({
      success: false,
      message: 'Featured update failed.',
    });
  }
});

module.exports = router;
