// Lovable's OAuth broker (/~oauth/initiate) only exists on Lovable hosting. On any other
// host (Vercel, a VPS, a custom domain served elsewhere) that relative path 404s, so the
// browser is sent to the broker on the published Lovable site instead. The broker then
// hands the visitor to Google and back to redirect_uri, which stays on the current host.
import { createLovableAuth, type OAuthProvider, type SignInWithOAuthResult } from "@lovable.dev/cloud-auth-js";
import { supabase } from "@/integrations/supabase/client";

export const LOVABLE_SITE_ORIGIN = "https://ulli-hovli-heritage-journeys.lovable.app";

const BROKER_PATH = "/~oauth/initiate";

export function oauthBrokerUrl(origin?: string): string {
  const current = origin ?? (typeof window === "undefined" ? "" : window.location.origin);
  return current.endsWith(".lovable.app") ? BROKER_PATH : `${LOVABLE_SITE_ORIGIN}${BROKER_PATH}`;
}

export async function signInWithSocial(
  provider: OAuthProvider,
  redirectUri: string,
): Promise<SignInWithOAuthResult> {
  const result = await createLovableAuth({ oauthBrokerUrl: oauthBrokerUrl() }).signInWithOAuth(provider, {
    redirect_uri: redirectUri,
  });

  if (result.redirected) return result;
  if (result.error) return result;

  try {
    await supabase.auth.setSession(result.tokens);
  } catch (error) {
    return { error: error instanceof Error ? error : new Error(String(error)) };
  }
  return result;
}
