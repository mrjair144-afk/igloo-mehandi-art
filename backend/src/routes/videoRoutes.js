
const express = require('express');
const multer = require('multer');
const crypto = require('crypto');

const verifyAdmin = require('../middleware/verifyAdmin');
const supabase = require('../config/supabase');

const router = express.Router();

const BUCKET = 'mehndi-videos';

const ALLOWED_CATEGORIES = [
  'Bridal',
  'Arabic',
  'Simple',
  'Engagement & Wedding',
  'Festival & Functions',
];

// Normalize category names from frontend
function normalizeVideoCategory(value) {
  if (typeof value !== 'string') {
    return null;
  }

  const normalized = value
    .normalize('NFKC')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();

  const aliases = {
    'bridal mehndi': 'Bridal',
    'arabic mehndi': 'Arabic',
    'simple mehndi': 'Simple',
    'engagement and wedding': 'Engagement & Wedding',
    'festival and functions': 'Festival & Functions',
  };

  const matchedCategory = ALLOWED_CATEGORIES.find(
    (category) => category.toLowerCase() === normalized
  );

  return matchedCategory || aliases[normalized] || null;
}

// Video upload configuration
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 100 * 1024 * 1024,
    files: 1,
  },
  fileFilter: (req, file, cb) => {
    const allowed = [
      'video/mp4',
      'video/webm',
      'video/quicktime',
    ];

    if (!allowed.includes(file.mimetype)) {
      return cb(
        new Error('Only MP4, WebM and MOV videos are allowed.')
      );
    }

    cb(null, true);
  },
});

// Generate temporary URL for private storage videos
async function addSignedUrl(video) {
  if (!video.video_path) {
    return video;
  }

  const { data, error } = await supabase.storage
    .from(BUCKET)
    .createSignedUrl(video.video_path, 3600);

  if (error) {
    throw error;
  }

  return {
    ...video,
    video_url: data.signedUrl,
  };
}

// PUBLIC: Get published videos
router.get('/public', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('mehndi_videos')
      .select(
        'id, title, description, category, video_path, instagram_url, thumbnail_url, created_at'
      )
      .eq('is_published', true)
      .order('created_at', { ascending: false });

    if (error) {
      throw error;
    }

    const videos = await Promise.all(
      (data || []).map(addSignedUrl)
    );

    return res.json({
      success: true,
      videos,
    });
  } catch (error) {
    console.error('Public videos error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Could not load published videos.',
    });
  }
});

// All routes below require admin authentication
router.use(verifyAdmin);

// ADMIN: Get all videos
router.get('/', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('mehndi_videos')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      throw error;
    }

    const videos = await Promise.all(
      (data || []).map(addSignedUrl)
    );

    return res.json({
      success: true,
      videos,
    });
  } catch (error) {
    console.error('Admin videos error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Could not load videos.',
    });
  }
});

// ADMIN: Upload video or add Instagram Reel
router.post('/upload', upload.single('video'), async (req, res) => {
  let uploadedPath = null;

  try {
    const {
      title,
      description,
      category,
      instagram_url,
      thumbnail_url,
      is_published,
    } = req.body;

    // Validate title
    if (
      typeof title !== 'string' ||
      !title.trim() ||
      title.trim().length > 120
    ) {
      return res.status(400).json({
        success: false,
        message: 'Enter a valid title (maximum 120 characters).',
      });
    }

    // Normalize and validate category
    const validCategory = normalizeVideoCategory(category);

    if (!validCategory) {
      console.error(
        '[Video Upload] Invalid category received:',
        JSON.stringify(category)
      );

      return res.status(400).json({
        success: false,
        message: 'Invalid category.',
      });
    }

    // Require a video file or Instagram URL
    if (!req.file && !instagram_url?.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Upload a video or provide an Instagram URL.',
      });
    }

    let videoPath = null;

    // Upload file to Supabase Storage
    if (req.file) {
      const extension = {
        'video/mp4': 'mp4',
        'video/webm': 'webm',
        'video/quicktime': 'mov',
      }[req.file.mimetype];

      uploadedPath = `${crypto.randomUUID()}.${extension}`;

      const { error: uploadError } = await supabase.storage
        .from(BUCKET)
        .upload(uploadedPath, req.file.buffer, {
          contentType: req.file.mimetype,
          upsert: false,
        });

      if (uploadError) {
        throw uploadError;
      }

      videoPath = uploadedPath;
    }

    // Save video information in database
    const { data, error } = await supabase
      .from('mehndi_videos')
      .insert({
        title: title.trim(),
        description: (description || '').trim(),
        category: validCategory,
        video_path: videoPath,
        video_url: null,
        instagram_url: instagram_url?.trim() || null,
        thumbnail_url: thumbnail_url?.trim() || null,
        is_published: is_published === 'true',
      })
      .select()
      .single();

    if (error) {
      throw error;
    }

    const video = await addSignedUrl(data);

    console.log('[Video Upload] Successful:', video.id);

    return res.status(201).json({
      success: true,
      video,
    });
  } catch (error) {
    // Remove uploaded file if database operation fails
    if (uploadedPath) {
      const { error: cleanupError } = await supabase.storage
        .from(BUCKET)
        .remove([uploadedPath]);

      if (cleanupError) {
        console.error(
          'Video cleanup failed:',
          cleanupError.message
        );
      }
    }

    console.error('Video upload failed:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Video upload failed.',
    });
  }
});

// ADMIN: Update video details
router.patch('/:id', async (req, res) => {
  try {
    const allowedFields = [
      'title',
      'description',
      'category',
      'instagram_url',
      'thumbnail_url',
      'is_published',
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    }

    // Normalize category during edit too
    if (updates.category !== undefined) {
      const validCategory = normalizeVideoCategory(
        updates.category
      );

      if (!validCategory) {
        return res.status(400).json({
          success: false,
          message: 'Invalid category.',
        });
      }

      updates.category = validCategory;
    }

    if (
      updates.title !== undefined &&
      (
        typeof updates.title !== 'string' ||
        !updates.title.trim() ||
        updates.title.trim().length > 120
      )
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid title.',
      });
    }

    if (
      updates.is_published !== undefined &&
      typeof updates.is_published !== 'boolean'
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid publish status.',
      });
    }

    if (!Object.keys(updates).length) {
      return res.status(400).json({
        success: false,
        message: 'No valid updates provided.',
      });
    }

    if (updates.title) {
      updates.title = updates.title.trim();
    }

    if (typeof updates.description === 'string') {
      updates.description = updates.description.trim();
    }

    updates.updated_at = new Date().toISOString();

    const { data, error } = await supabase
      .from('mehndi_videos')
      .update(updates)
      .eq('id', req.params.id)
      .select()
      .single();

    if (error) {
      throw error;
    }

    return res.json({
      success: true,
      video: await addSignedUrl(data),
    });
  } catch (error) {
    console.error('Video update failed:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Video update failed.',
    });
  }
});

// ADMIN: Delete video
router.delete('/:id', async (req, res) => {
  try {
    const { data: video, error: findError } = await supabase
      .from('mehndi_videos')
      .select('id, video_path')
      .eq('id', req.params.id)
      .single();

    if (findError) {
      throw findError;
    }

    const { error: deleteError } = await supabase
      .from('mehndi_videos')
      .delete()
      .eq('id', req.params.id);

    if (deleteError) {
      throw deleteError;
    }

    if (video.video_path) {
      const { error: storageError } = await supabase.storage
        .from(BUCKET)
        .remove([video.video_path]);

      if (storageError) {
        console.error(
          'Video storage cleanup failed:',
          storageError.message
        );
      }
    }

    return res.json({
      success: true,
      message: 'Video deleted.',
    });
  } catch (error) {
    console.error('Video delete failed:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Video deletion failed.',
    });
  }
});

module.exports = router;
