CREATE OR REPLACE FUNCTION public.create_admin_profile()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles(id, display_name)
  VALUES (NEW.id, coalesce(NEW.raw_user_meta_data->>'display_name', ''))
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

CREATE TRIGGER ulli_hovli_create_profile
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.create_admin_profile();

CREATE TRIGGER ulli_hovli_bootstrap_owner_insert
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.bootstrap_site_owner();

CREATE TRIGGER ulli_hovli_bootstrap_owner_confirmation
AFTER UPDATE OF email_confirmed_at, email ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.bootstrap_site_owner();

-- Regression tests use temporary rows, never modify auth.users, and vanish at commit.
CREATE TEMP TABLE owner_lifecycle_probe (
  id uuid, email text, email_confirmed_at timestamptz, raw_user_meta_data jsonb
) ON COMMIT DROP;
CREATE TRIGGER test_owner_lifecycle AFTER INSERT OR UPDATE ON owner_lifecycle_probe
FOR EACH ROW EXECUTE FUNCTION public.bootstrap_site_owner();
CREATE TEMP TABLE profile_lifecycle_probe (
  id uuid, raw_user_meta_data jsonb
) ON COMMIT DROP;
CREATE TRIGGER test_profile_lifecycle AFTER INSERT ON profile_lifecycle_probe
FOR EACH ROW EXECUTE FUNCTION public.create_admin_profile();

DO $$
DECLARE
  owner_id uuid;
  unverified_id uuid := gen_random_uuid();
  other_id uuid := gen_random_uuid();
BEGIN
  SELECT id INTO owner_id FROM auth.users
  WHERE lower(email) = 'hojiakbarmasharibov@gmail.com' AND email_confirmed_at IS NOT NULL;
  IF owner_id IS NULL THEN RAISE EXCEPTION 'Verified designated owner is missing'; END IF;

  INSERT INTO owner_lifecycle_probe VALUES
    (unverified_id, 'hojiakbarmasharibov@gmail.com', NULL, '{}'::jsonb),
    (other_id, 'owner-lifecycle-test@example.invalid', now(), '{"role":"admin"}'::jsonb);
  IF EXISTS (SELECT 1 FROM public.user_roles WHERE user_id IN (unverified_id,other_id))
    OR EXISTS (SELECT 1 FROM public.site_owners WHERE user_id IN (unverified_id,other_id)) THEN
    RAISE EXCEPTION 'Unverified or unrelated account received privileged access';
  END IF;

  INSERT INTO owner_lifecycle_probe VALUES
    (owner_id, 'hojiakbarmasharibov@gmail.com', NULL, '{}'::jsonb);
  UPDATE owner_lifecycle_probe SET email_confirmed_at = now() WHERE id = owner_id;
  IF NOT EXISTS (SELECT 1 FROM public.site_owners WHERE user_id = owner_id)
    OR NOT public.has_role(owner_id,'admin') THEN
    RAISE EXCEPTION 'Confirmed designated owner did not receive both permissions';
  END IF;

  INSERT INTO owner_lifecycle_probe VALUES
    (owner_id, 'hojiakbarmasharibov@gmail.com', now(), '{}'::jsonb);
  INSERT INTO profile_lifecycle_probe VALUES (owner_id,'{}'::jsonb), (owner_id,'{}'::jsonb);
  IF (SELECT count(*) FROM public.profiles WHERE id = owner_id) <> 1
    OR (SELECT count(*) FROM public.site_owners WHERE user_id = owner_id) <> 1
    OR (SELECT count(*) FROM public.user_roles WHERE user_id = owner_id AND role = 'admin') <> 1 THEN
    RAISE EXCEPTION 'Lifecycle replay duplicated owner data';
  END IF;
END;
$$;