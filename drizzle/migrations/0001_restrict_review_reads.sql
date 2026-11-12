DROP POLICY IF EXISTS reviews_public_read ON public.reviews;
CREATE POLICY reviews_owner_admin_read ON public.reviews FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));
REVOKE SELECT ON public.reviews FROM anon;

DROP POLICY IF EXISTS review_images_read ON storage.objects;
CREATE POLICY review_images_owner_read ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'site-images' AND (storage.foldername(name))[1] = 'reviews' AND (storage.foldername(name))[2] = (auth.uid())::text);