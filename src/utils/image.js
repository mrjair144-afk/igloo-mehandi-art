export const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_MB = 25;

export const ACCEPTED_FILES = [...ACCEPTED_TYPES, '.jpg', '.jpeg', '.png', '.webp'].join(',');

// Some phones and Windows apps report no type, or an old JPEG type, so check the extension too.
const isAccepted = (file) =>
  ACCEPTED_TYPES.includes(file.type)
  || (['', 'image/jpg', 'image/pjpeg'].includes(file.type) && /\.(jpe?g|png|webp)$/i.test(file.name));

export function fileProblem(file) {
  if (!isAccepted(file)) return 'Only JPG, JPEG, PNG or WebP photos can be uploaded.';
  if (file.size > MAX_MB * 1024 * 1024) return `Photo is larger than ${MAX_MB} MB.`;
  return '';
}

function render(bitmap, maxSide, quality) {
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext('2d');
  context.fillStyle = '#fff';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.imageSmoothingQuality = 'high';
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('Could not process this photo.'))), 'image/jpeg', quality);
  });
}

// Re-encoding keeps high quality and drops hidden metadata such as GPS location.
export async function prepareImage(file) {
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  try {
    return { full: await render(bitmap, 2400, 0.92), thumb: await render(bitmap, 800, 0.85) };
  } finally {
    bitmap.close();
  }
}
