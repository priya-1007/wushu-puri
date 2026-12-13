import { getImageUrl } from '../../services/mediaService';

/**
 * Shared image component enforcing centralized URL resolution, async decoding,
 * and lazy loading by default (eager + high fetchPriority for hero priority images).
 */
export default function SiteImage({
  imagePath,
  alt = '',
  width,
  height,
  className = '',
  priority = false,
  ...rest
}) {
  const src = getImageUrl(imagePath);
  if (!src) return null;

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
      className={className}
      {...rest}
    />
  );
}
