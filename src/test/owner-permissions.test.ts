import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const adminUsers = readFileSync('src/components/AdminUsers.tsx', 'utf8');
const adminFunctions = readFileSync('src/lib/admin.functions.ts', 'utf8');
const useAccount = readFileSync('src/hooks/use-account.ts', 'utf8');

describe('Owner permission contracts', () => {
  it('grants and revokes admin rights only through the owner-checked manage_admin function', () => {
    expect(adminUsers).toContain("rpc('manage_admin'");
    expect(adminUsers).not.toContain("from('user_roles')");
  });

  it('never writes the roles table directly from application code', () => {
    expect(adminFunctions).not.toMatch(/from\((['"])user_roles\1\)/);
    expect(useAccount).not.toMatch(/from\((['"])user_roles\1\)/);
  });

  it('decides admin access on the server with has_role, not client storage', () => {
    expect(adminFunctions).toContain('requireSupabaseAuth');
    expect(adminFunctions).toContain("rpc('has_role'");
    expect(adminFunctions).not.toMatch(/localStorage|sessionStorage/);
  });

  it('asks the database whether the signed-in account is the main administrator', () => {
    expect(useAccount).toContain("rpc('is_site_owner'");
    expect(useAccount).not.toMatch(/localStorage|sessionStorage/);
  });
});
