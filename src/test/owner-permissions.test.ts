import { readFileSync } from 'node:fs';
import { describe,expect,it } from 'vitest';
const sql=readFileSync('drizzle/migrations/0002_owner_managed_admins.sql','utf8');
describe('Owner permission contracts',()=>{
 it('grants the designated email only after confirmation',()=>{expect(sql).toContain("lower(NEW.email)='hojiakbarmasharibov@gmail.com' AND NEW.email_confirmed_at IS NOT NULL");});
 it('restricts adding other admins to the main owner',()=>{const manage=sql.split('CREATE FUNCTION public.manage_admin')[1]?.split('CREATE FUNCTION public.list_admins')[0];expect(manage).toContain("IF NOT public.is_site_owner() THEN RAISE EXCEPTION");expect(manage).toContain("email_confirmed_at IS NOT NULL");});
 it('does not allow the main owner to be removed',()=>{expect(sql).toContain("IF EXISTS(SELECT 1 FROM public.site_owners WHERE user_id=target) THEN RAISE EXCEPTION 'Main administrator cannot be removed'");});
});
