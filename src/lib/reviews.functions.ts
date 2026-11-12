import { createServerFn } from '@tanstack/react-start';

export type PublicReview = { id: string; author_name: string; rating: number; body: string; created_at: string; urls: string[] };

// Public reviews feed: returns only display fields (never user_id) and signs photo paths
// only when they sit in the review author's own reviews/<user_id>/ folder.
export const publicReviews = createServerFn({ method: 'GET' }).handler(async (): Promise<PublicReview[]> => {
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
  const { data, error } = await supabaseAdmin
    .from('reviews')
    .select('id,user_id,author_name,rating,body,images,created_at')
    .order('created_at', { ascending: false })
    .limit(100);
  if (error) throw new Error('Reviews unavailable');
  return Promise.all((data ?? []).map(async (r) => {
    const prefix = `reviews/${r.user_id}/`;
    const paths = (Array.isArray(r.images) ? r.images : [])
      .filter((p): p is string => typeof p === 'string' && p.startsWith(prefix) && !p.includes('..'))
      .slice(0, 5);
    let urls: string[] = [];
    if (paths.length) {
      const { data: signed } = await supabaseAdmin.storage.from('site-images').createSignedUrls(paths, 3600);
      urls = (signed ?? []).map((s) => s.signedUrl).filter((u): u is string => !!u);
    }
    return { id: r.id, author_name: r.author_name, rating: r.rating, body: r.body, created_at: r.created_at, urls };
  }));
});
