import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { LOVABLE_SITE_ORIGIN, oauthBrokerUrl, signInWithSocial, usesManagedOAuth } from '../lib/auth';

const mocks = vi.hoisted(() => ({ direct: vi.fn(), broker: vi.fn(), setSession: vi.fn() }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: { auth: { signInWithOAuth: mocks.direct, setSession: mocks.setSession } } }));
vi.mock('@lovable.dev/cloud-auth-js', () => ({ createLovableAuth: () => ({ signInWithOAuth: mocks.broker }) }));

beforeEach(() => vi.resetAllMocks());
afterEach(() => vi.unstubAllEnvs());

describe('social sign-in broker', () => {
  it('keeps the relative broker while the site itself runs on Lovable hosting', () => {
    expect(oauthBrokerUrl('https://ulli-hovli-heritage-journeys.lovable.app')).toBe('/~oauth/initiate');
    expect(oauthBrokerUrl('https://id-preview--e4220458-2974-4ede-8382-20060b7380e8.lovable.app')).toBe('/~oauth/initiate');
  });

  it('sends off-Lovable hosts to the published Lovable broker instead of a local 404', () => {
    expect(oauthBrokerUrl('https://ullihovli.vercel.app')).toBe(`${LOVABLE_SITE_ORIGIN}/~oauth/initiate`);
    expect(oauthBrokerUrl('https://ullihovli.com')).toBe(`${LOVABLE_SITE_ORIGIN}/~oauth/initiate`);
  });
});

describe('Google sign-in for an independent backend', () => {
  it('chooses providers by backend, not by website hosting', () => {
    expect(usesManagedOAuth('https://iskhjzvxwqomqsqpbshe.supabase.co')).toBe(true);
    expect(usesManagedOAuth('https://independent.supabase.co')).toBe(false);
  });

  it('uses the independent Google provider and returns to the homepage', async () => {
    vi.stubEnv('VITE_SUPABASE_URL', 'https://independent.supabase.co');
    mocks.direct.mockResolvedValue({ error: null });
    expect(await signInWithSocial('google', 'https://ullihovli.vercel.app')).toEqual({ error: null, redirected: true });
    expect(mocks.direct).toHaveBeenCalledWith({ provider: 'google', options: { redirectTo: 'https://ullihovli.vercel.app' } });
    expect(mocks.broker).not.toHaveBeenCalled();
    expect(mocks.setSession).not.toHaveBeenCalled();
  });

  it('surfaces provider failures instead of reporting a successful redirect', async () => {
    vi.stubEnv('VITE_SUPABASE_URL', 'https://independent.supabase.co');
    const error = new Error('Provider unavailable');
    mocks.direct.mockResolvedValue({ error });
    expect(await signInWithSocial('google', 'https://ullihovli.vercel.app')).toEqual({ error });
  });

  it('handles a network failure without an unhandled rejection', async () => {
    vi.stubEnv('VITE_SUPABASE_URL', 'https://independent.supabase.co');
    mocks.direct.mockRejectedValue(new Error('Network unavailable'));
    expect((await signInWithSocial('google', 'https://ullihovli.vercel.app')).error?.message).toBe('Network unavailable');
  });

  it('preserves broker sign-in for the managed Cloud backend', async () => {
    vi.stubEnv('VITE_SUPABASE_URL', 'https://iskhjzvxwqomqsqpbshe.supabase.co');
    mocks.broker.mockResolvedValue({ error: null, redirected: true });
    expect(await signInWithSocial('google', 'https://example.lovable.app')).toEqual({ error: null, redirected: true });
    expect(mocks.broker).toHaveBeenCalledWith('google', { redirect_uri: 'https://example.lovable.app' });
    expect(mocks.direct).not.toHaveBeenCalled();
  });
});
