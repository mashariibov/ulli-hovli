import { describe, expect, it } from 'vitest';
import { mergeGalleryPhotos } from '../lib/gallery';
describe('gallery photo sources', () => {
 it('includes published admin gallery photos and keeps originals', () => {
  expect(mergeGalleryPhotos([{url:'original.jpg',alt:'Original'}], [{url:'admin.jpg?token=new',alt:'Admin'}])).toEqual([{url:'admin.jpg?token=new',alt:'Admin'}, {url:'original.jpg',alt:'Original'}]);
 });
 it('deduplicates signed photo paths and keeps the current published caption', () => {
  expect(mergeGalleryPhotos([{url:'photo.jpg?token=old',alt:'Old'}], [{url:'photo.jpg?token=new',alt:'New'}])).toEqual([{url:'photo.jpg?token=new',alt:'New'}]);
 });
});
