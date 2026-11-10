DROP TRIGGER IF EXISTS on_auth_user_created_profile ON auth.users;
CREATE TRIGGER on_auth_user_created_profile AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.create_admin_profile();
DROP TRIGGER IF EXISTS on_auth_user_owner_bootstrap ON auth.users;
CREATE TRIGGER on_auth_user_owner_bootstrap AFTER INSERT OR UPDATE OF email_confirmed_at ON auth.users FOR EACH ROW EXECUTE FUNCTION public.bootstrap_site_owner();