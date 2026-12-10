CREATE OR REPLACE FUNCTION public.is_site_owner()
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$ SELECT EXISTS(SELECT 1 FROM public.site_owners o JOIN auth.users u ON u.id=o.user_id WHERE o.user_id=auth.uid() AND lower(u.email) IN ('hojiakbarmasharibov@gmail.com','travelkhorezmkhivasarvar@gmail.com') AND u.email_confirmed_at IS NOT NULL); $function$;

CREATE OR REPLACE FUNCTION public.bootstrap_site_owner()
 RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$ BEGIN IF lower(NEW.email) IN ('hojiakbarmasharibov@gmail.com','travelkhorezmkhivasarvar@gmail.com') AND NEW.email_confirmed_at IS NOT NULL THEN INSERT INTO public.profiles(id,display_name) VALUES(NEW.id,coalesce(NEW.raw_user_meta_data->>'display_name','')) ON CONFLICT(id) DO NOTHING; INSERT INTO public.site_owners(user_id) VALUES(NEW.id) ON CONFLICT DO NOTHING; INSERT INTO public.user_roles(user_id,role) VALUES(NEW.id,'admin') ON CONFLICT DO NOTHING; END IF; RETURN NEW; END; $function$;

INSERT INTO public.site_owners(user_id)
SELECT u.id FROM auth.users u WHERE lower(u.email)='travelkhorezmkhivasarvar@gmail.com' AND u.email_confirmed_at IS NOT NULL
ON CONFLICT DO NOTHING;

INSERT INTO public.user_roles(user_id,role)
SELECT u.id,'admin' FROM auth.users u WHERE lower(u.email)='travelkhorezmkhivasarvar@gmail.com' AND u.email_confirmed_at IS NOT NULL
AND NOT EXISTS(SELECT 1 FROM public.user_roles r WHERE r.user_id=u.id AND r.role='admin');