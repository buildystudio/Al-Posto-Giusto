import type { CSSProperties } from 'react';
import imageMetadataJson from '@/lib/image-metadata.json';
import type { ImageMetadataMap } from '@/types/media';

const imageMetadata = imageMetadataJson as ImageMetadataMap;

export interface StaticImageProps {
  /** Base path without file extension, e.g. "/images/hero" */
  src: string;
  alt: string;
  sizes?: string;
  className?: string;
  pictureClassName?: string;
  fill?: boolean;
  priority?: boolean;
  decorative?: boolean;
  showBlur?: boolean;
}

/**
 * Custom static responsive image component serving pre-generated AVIF & WebP
 * variants (-mobile, -tablet, -desktop) with Base64 blur placeholders and
 * zero Vercel Image Optimization runtime cost.
 */
export function StaticImage({
  src,
  alt,
  sizes = '100vw',
  className = '',
  pictureClassName = '',
  fill = false,
  priority = false,
  decorative = false,
  showBlur = true,
}: StaticImageProps) {
  const normalizedSrc = src.replace(/\.(jpe?g|png|webp|avif)$/i, '');
  const meta = imageMetadata[normalizedSrc];

  const resolvedAlt = decorative ? '' : alt;
  const resolvedLoading = priority ? 'eager' : 'lazy';
  const resolvedFetchPriority = priority ? 'high' : undefined;
  const resolvedClassName = fill
    ? `h-full w-full ${className}`
    : `h-auto w-full ${className}`;

  if (!meta) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- StaticImage replaces next/image with static pre-optimized assets
      <img
        src={src}
        alt={resolvedAlt}
        loading={resolvedLoading}
        decoding="async"
        fetchPriority={resolvedFetchPriority}
        className={fill ? `absolute inset-0 ${resolvedClassName}` : resolvedClassName}
      />
    );
  }

  const avifSrcSet = [
    `${meta.variants.mobile.avif} ${meta.variants.mobile.width}w`,
    `${meta.variants.tablet.avif} ${meta.variants.tablet.width}w`,
    `${meta.variants.desktop.avif} ${meta.variants.desktop.width}w`,
  ].join(', ');

  const webpSrcSet = [
    `${meta.variants.mobile.webp} ${meta.variants.mobile.width}w`,
    `${meta.variants.tablet.webp} ${meta.variants.tablet.width}w`,
    `${meta.variants.desktop.webp} ${meta.variants.desktop.width}w`,
  ].join(', ');

  const imgStyle: CSSProperties | undefined = showBlur
    ? {
        backgroundImage: `url("${meta.blurDataURL}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }
    : undefined;

  return (
    <picture
      className={
        fill
          ? `block h-full w-full ${pictureClassName}`
          : `block ${pictureClassName}`
      }
    >
      <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
      <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      <img
        src={meta.fallbackSrc}
        alt={resolvedAlt}
        width={meta.width}
        height={meta.height}
        loading={resolvedLoading}
        decoding="async"
        fetchPriority={resolvedFetchPriority}
        style={imgStyle}
        className={resolvedClassName}
      />
    </picture>
  );
}
