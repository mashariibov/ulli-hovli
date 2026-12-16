<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Application architecture
- Keep CMS page additions in public.page_content, accessed through the shared ContentProvider; existing editorial layouts remain intact.
- Store private requests and messages in SQL with admin-only RLS; guest access uses unguessable request tokens and narrowly scoped SQL functions.
- Roles live only in user_roles; idempotent profile creation and owner lifecycle triggers handle signup and email confirmation, granting the designated owners (an email allowlist shared by is_site_owner and bootstrap_site_owner) only after verification; owner-checked SQL functions manage other admins, never signup metadata.
- Photos use private site-images storage; public signing only accepts paths from published page_content or a review author's own reviews/<user_id>/ folder, because public buckets are blocked. Public review lists come from a server function that omits user_id; the reviews table itself is owner/admin-readable only.
- Admin routes live under the client-only authenticated layout; private handlers validate authentication independently.
- This project's migration history starts empty and the database schema predates it: never regenerate a baseline with drizzle-kit pull/generate. Record changes as new numbered migrations only, and read the live database (not migration files) for current schema truth.
- Static UI text added outside the main dictionaries lives in src/i18n/ui.ts for all 20 languages; never hardcode visitor-facing strings in one language.
- Admin page text is written in any language and auto-translated on save (translatePage → page_content.translations); visitors see localizeRow output, falling back to the original text.
- Format visitor prices through the shared currency helper, including dictionary prose and localized CMS text; never convert persisted booking amounts or media URLs.

- Keep booking activity IDs/prices in the shared service catalogue, derive validation limits from its size, and merge localized activity names in useSiteT so selection and estimate labels stay consistent.
- The gallery merges bundled photos with published gallery CMS images through ContentProvider; it suppresses the shared duplicate image grid while preserving CMS body text.
- Load the Three.js photo hall lazily behind ClientOnly, keeping WebGL allocation in effects; use scoped CSS hall tokens for its materials and dispose resources on unmount to preserve SSR and memory safety.
- Off-Lovable hosts (e.g. Vercel) get uploaded photos through the /__l5e/assets-v1/ pass-through in src/server.ts (plus vercel.json rewrite), because that path is only served natively by Lovable hosting; keep both pointing at the published Lovable URL.
- Social sign-in uses src/lib/auth.ts: select the Lovable broker only for this project's managed Cloud backend; independently configured backends use their own Google OAuth provider, regardless of hosting origin, to avoid exchanging credentials against the wrong backend. Return Google sign-in to the public same-origin homepage; keep role checks independent of OAuth redirects.
