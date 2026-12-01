import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Star, ImagePlus, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAccount } from "@/hooks/use-account";
import { useSiteText } from "@/i18n/store";
import { Button } from "@/components/ui/button";
import { publicReviews, type PublicReview } from "@/lib/reviews.functions";

type Review = PublicReview;

async function loadReviews(): Promise<Review[]> {
  return publicReviews();
}

// Database rules only return the signed-in user's own reviews (or all for admins), so this lists what they may delete.
async function loadDeletableIds(): Promise<string[]> {
  const { data, error } = await supabase.from("reviews").select("id");
  if (error) throw error;
  return (data ?? []).map((r) => r.id);
}

export function ReviewsBoard() {
  const text = useSiteText();
  const t = {write: text("Share your experience"),name: text("Your name"),text: text("Your review"),photos: text("Add photos (up to 5)"),send: text("Publish review"),login: text("Sign in to leave a review"),empty: text("No reviews yet \u2014 be the first."),ok: text("Thank you! Your review is published."),del: text("Delete")};
  const qc = useQueryClient();
  const { data: account } = useAccount();
  const { data: reviews = [] } = useQuery({ queryKey: ["reviews"], queryFn: loadReviews });
  const { data: deletable = [] } = useQuery({ queryKey: ["reviews", "deletable", account?.user.id ?? null], queryFn: loadDeletableIds, enabled: !!account });
  const [rating, setRating] = useState(5);
  const [name, setName] = useState("");
  const [body, setBody] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [zoom, setZoom] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!account || body.trim().length < 3) return;
    setBusy(true);
    try {
      const paths: string[] = [];
      for (const f of files.slice(0, 5)) {
        const p = `reviews/${account.user.id}/${crypto.randomUUID()}.${f.name.split(".").pop() || "jpg"}`;
        const { error } = await supabase.storage.from("site-images").upload(p, f, { contentType: f.type });
        if (error) throw error;
        paths.push(p);
      }
      const { error } = await supabase.from("reviews").insert({ rating, body: body.trim(), author_name: name.trim() || account.user.email?.split("@")[0] || text("Guest"), images: paths });
      if (error) throw error;
      setBody(""); setFiles([]); setRating(5);
      toast.success(t.ok);
      qc.invalidateQueries({ queryKey: ["reviews"] });
    } catch (err) { toast.error((err as Error).message); } finally { setBusy(false); }
  }

  async function remove(id: string) {
    await supabase.from("reviews").delete().eq("id", id);
    qc.invalidateQueries({ queryKey: ["reviews"] });
  }

  return (
    <div className="not-prose space-y-10">
      <div className="rounded-lg border bg-card p-6">
        <h2 className="!mt-0 text-3xl">{t.write}</h2>
        {account ? (
          <form onSubmit={submit} className="mt-5 space-y-4 text-base">
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <button type="button" key={n} onClick={() => setRating(n)} aria-label={`${n}`}>
                  <Star className={`h-7 w-7 ${n <= rating ? "fill-primary text-primary" : "text-muted-foreground"}`} />
                </button>
              ))}
            </div>
            <input className="w-full rounded-md border bg-background px-3 py-2" placeholder={t.name} value={name} onChange={(e) => setName(e.target.value)} maxLength={80} />
            <textarea className="min-h-32 w-full rounded-md border bg-background px-3 py-2" placeholder={t.text} value={body} onChange={(e) => setBody(e.target.value)} maxLength={3000} required />
            <label className="flex cursor-pointer items-center gap-2 text-sm text-muted-foreground">
              <ImagePlus className="h-5 w-5" /> {t.photos}
              <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => setFiles([...files, ...Array.from(e.target.files ?? [])].slice(0, 5))} />
            </label>
            {files.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {files.map((f, i) => (
                  <div key={i} className="relative">
                    <img src={URL.createObjectURL(f)} alt="" className="h-20 w-20 rounded-md object-cover" />
                    <button type="button" onClick={() => setFiles(files.filter((_, j) => j !== i))} className="absolute -right-2 -top-2 rounded-full bg-background p-0.5 shadow"><X className="h-4 w-4" /></button>
                  </div>
                ))}
              </div>
            )}
            <Button type="submit" disabled={busy}>{busy ? "…" : t.send}</Button>
          </form>
        ) : (
          <Button asChild className="mt-4"><Link to="/auth">{t.login}</Link></Button>
        )}
      </div>

      {reviews.length === 0 ? <p className="text-muted-foreground">{t.empty}</p> : (
        <div className="grid gap-5 md:grid-cols-2">
          {reviews.map((r) => (
            <article key={r.id} className="rounded-lg border bg-card p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-xl font-semibold">{r.author_name}</h3>
                <span className="text-sm text-muted-foreground">{new Date(r.created_at).toLocaleDateString()}</span>
              </div>
              <div className="mt-1 flex">{[1, 2, 3, 4, 5].map((n) => <Star key={n} className={`h-4 w-4 ${n <= r.rating ? "fill-primary text-primary" : "text-muted-foreground"}`} />)}</div>
              <p className="mt-3 whitespace-pre-line text-base">{r.body}</p>
              {r.urls.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {r.urls.map((u) => <img key={u} src={u} alt="" onClick={() => setZoom(u)} className="h-24 w-24 cursor-zoom-in rounded-md object-cover" />)}
                </div>
              )}
              {account && deletable.includes(r.id) && (
                <button onClick={() => remove(r.id)} className="mt-3 text-sm text-destructive underline">{t.del}</button>
              )}
            </article>
          ))}
        </div>
      )}
      {zoom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/80 p-6" onClick={() => setZoom(null)}>
          <img src={zoom} alt="" className="max-h-full max-w-full rounded-lg" />
        </div>
      )}
    </div>
  );
}
