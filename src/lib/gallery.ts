export type GalleryPhoto = { url: string; alt: string };
/** Signed storage URLs rotate; compare the underlying path, not their token. */
export function mergeGalleryPhotos(base: GalleryPhoto[], published: GalleryPhoto[]): GalleryPhoto[] {
  const seen = new Set<string>();
  return [...published, ...base].filter(photo => {
    const key = photo.url.split('?')[0] ?? photo.url;
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
