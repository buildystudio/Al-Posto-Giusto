export interface ImageVariantSet {
  mobile: {
    avif: string;
    webp: string;
    width: number;
  };
  tablet: {
    avif: string;
    webp: string;
    width: number;
  };
  desktop: {
    avif: string;
    webp: string;
    width: number;
  };
}

export interface ImageMetadataEntry {
  baseName: string;
  width: number;
  height: number;
  aspectRatio: string;
  blurDataURL: string;
  fallbackSrc: string;
  variants: ImageVariantSet;
}

export type ImageMetadataMap = Record<string, ImageMetadataEntry>;
