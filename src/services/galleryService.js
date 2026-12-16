
import { invalidate } from './contentService.js';
import { auth } from './firebase.js';
import { prepareImage } from '../utils/image.js';

const API_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000'
).replace(/\/$/, '');

async function getAuthToken() {
  const user = auth?.currentUser;

  if (!user) {
    throw new Error('Please log in as an admin.');
  }

  return user.getIdToken();
}

async function apiRequest(path, options = {}) {
  const token = await getAuthToken();

  const response = await fetch(`${API_URL}/api/gallery${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(options.headers || {}),
    },
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(result.message || `Gallery request failed (${response.status}).`);
  }

  return result;
}

export async function uploadPhoto(file, { category, caption }, onProgress) {
  const { full, thumb } = await prepareImage(file);

  const formData = new FormData();

  formData.append('full', full, 'full.jpg');
  formData.append('thumb', thumb, 'thumb.jpg');
  formData.append('category', category);
  formData.append('caption', (caption || '').trim());

  onProgress?.(0.1);

  const result = await apiRequest('/upload', {
    method: 'POST',
    body: formData,
  });

  onProgress?.(1);
  invalidate('gallery');

  return result;
}

export async function deletePhoto(photo) {
  if (!photo?.id) {
    throw new Error('Invalid gallery photo.');
  }

  const result = await apiRequest(`/${encodeURIComponent(photo.id)}`, {
    method: 'DELETE',
  });

  invalidate('gallery');
  return result;
}

export async function setFeatured(id, featured) {
  if (typeof featured !== 'boolean') {
    throw new Error('Invalid featured status.');
  }

  const result = await apiRequest(`/${encodeURIComponent(id)}/featured`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ featured }),
  });

  invalidate('gallery');
  return result;
}
