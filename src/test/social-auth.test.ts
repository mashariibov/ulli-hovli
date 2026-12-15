import { describe, expect, it } from 'vitest';
import { LOVABLE_SITE_ORIGIN, oauthBrokerUrl } from '../lib/auth';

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
