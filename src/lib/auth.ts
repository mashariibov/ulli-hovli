// Managed Cloud accounts use the Lovable broker; an independently configured
// Supabase project uses its own Google provider instead.
import { createLovableAuth, type OAuthProvider, type SignInWithOAuthResult } from "@lovable.dev/cloud-auth-js";
import { supabase } from "@/integrations/supabase/client";

export const LOVABLE_SITE_ORIGIN = "https://ulli-hovli-heritage-journeys.lovable.app";

const BROKER_PATH = "/~oauth/initiate";

export function usesManagedOAuth(backendUrl = import.meta.env['VITE_SUPABASE_URL']): boolean {
  if (!backendUrl) return true;
  return new URL(backendUrl).hostname === 'iskhjzvxwqomqsqpbshe.supabase.co';
}

export function oauthBrokerUrl(origin?: string): string {
  const current = origin ?? (typeof window === "undefined" ? "" : window.location.origin);
  return current.endsWith(".lovable.app") ? BROKER_PATH : `${LOVABLE_SITE_ORIGIN}${BROKER_PATH}`;
}

export async function signInWithSocial(
  provider: OAuthProvider,
  redirectUri: string,
): Promise<SignInWithOAuthResult> {
  if (provider === 'google' && !usesManagedOAuth()) {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: redirectUri },
      });
      return error ? { error } : { error: null, redirected: true };
    } catch (error) {
      return { error: error instanceof Error ? error : new Error(String(error)) };
    }
  }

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
