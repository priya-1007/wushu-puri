import { useState } from 'react';
import { uploadAdminPhoto } from '../../../services/adminCmsService';
import { getImageUrl } from '../../../services/mediaService';

const ALLOWED_TYPES = ['image/webp', 'image/jpeg', 'image/png'];

/**
 * Photo uploader (WebP/JPEG/PNG <= 5 MB, 2 MB emblem) with live WebP preview and required alt text.
 */
export default function CloudinaryImageInput({
  label = 'Photograph',
  imageUrl,
  altText,
  onChangeImage,
  onChangeAlt,
  preset = 'card',
  folder = 'cms',
  section = '',
  required = false,
  disabled = false,
}) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const maxBytes = preset === 'emblem' ? 2 * 1024 * 1024 : 5 * 1024 * 1024;
  const maxMb = Math.round(maxBytes / (1024 * 1024));

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadError('');

    if (!ALLOWED_TYPES.includes(file.type)) {
      setUploadError('Only WebP, JPEG, or PNG photos are allowed.');
      return;
    }
    if (file.size > maxBytes) {
      setUploadError(`Selected photo exceeds ${maxMb} MB limit.`);
      return;
    }

    setUploading(true);
    try {
      const uploaded = await uploadAdminPhoto(file, { preset, section: section || folder });
      onChangeImage(uploaded.url);
    } catch (err) {
      setUploadError(err.message || 'Upload failed.');
    } finally {
      setUploading(false);
      event.target.value = '';
    }
  };

  return (
    <div className="rounded-xl border border-outline dark:border-outline-dark bg-sand-ivory/30 dark:bg-surface-dark p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-label text-sm font-medium">
          {label} {required ? '*' : ''}
        </span>
        <span className="font-mono text-[11px] text-on-surface-variant dark:text-on-dark-muted">
          WebP/JPG/PNG up to {maxMb} MB ({preset})
        </span>
      </div>

      {imageUrl && (
        <div className="flex items-center gap-3">
          <img
            src={getImageUrl(imageUrl)}
            alt={altText || label}
            className="h-20 w-28 object-cover rounded-lg border border-outline dark:border-outline-dark bg-surface"
          />
          <input
            type="text"
            value={imageUrl}
            onChange={(e) => onChangeImage(e.target.value)}
            disabled={disabled}
            placeholder="Stored image path or Cloudinary URL"
            className="flex-1 rounded-lg border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated px-3 py-1.5 text-xs font-mono"
          />
        </div>
      )}

      {!imageUrl && (
        <input
          type="text"
          value={imageUrl || ''}
          onChange={(e) => onChangeImage(e.target.value)}
          disabled={disabled}
          placeholder="Upload a file below or enter existing image path"
          className="w-full rounded-lg border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated px-3 py-1.5 text-xs font-mono"
        />
      )}

      <div className="flex flex-wrap items-center gap-3">
        <label className="inline-flex items-center px-3 py-1.5 rounded-lg border border-ocean-teal text-ocean-teal dark:border-temple-gold dark:text-temple-gold text-xs font-label font-medium cursor-pointer hover:opacity-85">
          <span>{uploading ? 'Optimizing & Uploading...' : 'Upload Photo from Device'}</span>
          <input
            type="file"
            accept="image/webp,image/jpeg,image/png"
            disabled={disabled || uploading}
            onChange={handleFileChange}
            className="sr-only"
          />
        </label>
        {imageUrl && !disabled && (
          <button
            type="button"
            onClick={() => onChangeImage('')}
            className="text-xs text-heritage-red hover:underline"
          >
            Remove Photo
          </button>
        )}
      </div>

      <label className="flex flex-col gap-1 text-xs">
        <span className="font-label">
          Alt Text (Accessibility Description) {imageUrl ? '*' : ''}
        </span>
        <input
          type="text"
          value={altText || ''}
          disabled={disabled}
          required={Boolean(imageUrl)}
          maxLength={180}
          onChange={(e) => onChangeAlt(e.target.value)}
          placeholder="Describe what is clearly visible in this photo"
          className="rounded-lg border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated px-3 py-1.5 text-sm"
        />
      </label>

      {uploadError && (
        <p role="alert" className="text-xs text-heritage-red">
          {uploadError}
        </p>
      )}
    </div>
  );
}
