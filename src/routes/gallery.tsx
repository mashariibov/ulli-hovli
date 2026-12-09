import { useSiteLang, useSiteText } from "@/i18n/store";
import { DICTS } from "@/i18n";
import { GALLERY_UI, UI } from "@/i18n/ui";
import { ClientOnly, createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { lazy, Suspense, useCallback, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Grid2X2, Cuboid, Expand, Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { pageHead } from "@/lib/site";
import { usePageContent } from "@/components/Content";
import { mergeGalleryPhotos } from "@/lib/gallery";
import type { HallControls } from "@/components/PhotoHall";
import a from "@/assets/g-image-3-png.asset.json";
import b from "@/assets/g-image-4-png.asset.json";
import c from "@/assets/g-image-4-webp.asset.json";
import d from "@/assets/g-image-5-webp.asset.json";
import e from "@/assets/g-image-6-webp.asset.json";
import f from "@/assets/g-image-7-webp.asset.json";
import g from "@/assets/g-image-8-webp.asset.json";
import h from "@/assets/g-image-9-webp.asset.json";
import i from "@/assets/g-courtyard-terrace.jpg.asset.json";
import j from "@/assets/g-courtyard-table.jpg.asset.json";
import k from "@/assets/g-courtyard-tapchan.jpg.asset.json";
import l from "@/assets/g-museum-costumes.jpg.asset.json";
import m from "@/assets/g-courtyard-swing.jpg.asset.json";
import n from "@/assets/g-yurt-crown.webp.asset.json";
import o from "@/assets/g-archery-guests.webp.asset.json";
import q from "@/assets/g-archery-aim.webp.asset.json";


const PhotoHall = lazy(() => import("@/components/PhotoHall"));
export const Route = createFileRoute("/gallery")({
  head: () => pageHead("Photo Gallery", "Explore Ulli Hovli's fortress, crafts and hospitality in an interactive photo hall."),
  component: Page,
});
const originals = [a, b, c, d, e, f, g, h, i, j, k, l, m, n, o, q].map(p => p.url);
function Page() {
  const text = useSiteText(); const lang = useSiteLang(); const t = DICTS[lang]; const labels = GALLERY_UI[lang];
  const content = usePageContent(); const controls = useRef<HallControls | null>(null);
  const [mode, setMode] = useState<'hall' | 'grid'>('hall'); const [failed, setFailed] = useState(false);
  const [selected, setSelected] = useState(0); const [open, setOpen] = useState<number | null>(null);
  const photos = useMemo(() => mergeGalleryPhotos(originals.map((url, i) => ({url, alt: `${t.pages.gallery.title} · ${i + 1}`})), content?.images ?? []), [content?.images, t.pages.gallery.title]);
  const onFailure = useCallback(() => { setFailed(true); setMode('grid'); }, []);
  const chosen = photos[selected] ?? photos[0]; const viewing = open === null ? undefined : photos[open];
  const moveViewer = (direction: number) => setOpen(index => index === null ? null : (index + direction + photos.length) % photos.length);
  return <section className="photo-hall" aria-label={t.pages.gallery.title}>
    <div className="hall-toolbar">
      <h1 className="hall-wordmark">{content?.title || t.pages.gallery.title}</h1>
      <div className="hall-toggle">
        <Button variant="ghost" title={labels[0]} aria-label={labels[0]} aria-pressed={mode === 'hall'} disabled={failed} onClick={() => setMode('hall')}><Cuboid size={17}/><span>{labels[0]}</span></Button>
        <Button variant="ghost" title={labels[1]} aria-label={labels[1]} aria-pressed={mode === 'grid'} onClick={() => setMode('grid')}><Grid2X2 size={17}/><span>{labels[1]}</span></Button>
      </div>
    </div>
    {mode === 'hall' ? <div className="hall-stage">
      <ClientOnly fallback={<div className="hall-loading"><Loader2 className="animate-spin" aria-label={UI[lang].account.loading}/></div>}>
        <Suspense fallback={<div className="hall-loading"><Loader2 className="animate-spin" aria-label={UI[lang].account.loading}/></div>}>
          <PhotoHall photos={photos} controls={controls} onSelect={setSelected} onOpen={setOpen} onFailure={onFailure}/>
        </Suspense>
      </ClientOnly>
      <div className="hall-caption"><p>{t.pages.gallery.title} / {String(selected + 1).padStart(2, '0')} — {String(photos.length).padStart(2, '0')}</p><p className="hall-photo-name">{chosen?.alt}</p></div>
      <div className="hall-navigation">
        <Button variant="ghost" size="icon" title={labels[2]} aria-label={labels[2]} onClick={() => controls.current?.step(-1)}><ArrowLeft/></Button>
        <Button variant="ghost" size="icon" title={labels[3]} aria-label={labels[3]} onClick={() => controls.current?.step(1)}><ArrowRight/></Button>
        <Button variant="ghost" className="hall-view" onClick={() => setOpen(selected)}><Expand size={17}/>{labels[4]}</Button>
      </div>
    </div> : <div className="hall-grid-wrap"><div className="hall-grid">{photos.map((photo, i) => <figure key={photo.url}>
      <Button variant="ghost" className="hall-grid-photo" aria-label={`${labels[4]}: ${photo.alt}`} onClick={() => {setSelected(i); setOpen(i);}}><img src={photo.url} alt={photo.alt} loading="lazy"/></Button>
      <figcaption><span>{String(i + 1).padStart(2, '0')}</span>{photo.alt}</figcaption>
    </figure>)}</div></div>}
    <Dialog open={open !== null} onOpenChange={value => {if (!value) setOpen(null);}}>
      <DialogContent className="hall-dialog max-w-5xl" onKeyDown={e => {if (e.key === 'ArrowRight') moveViewer(1); if (e.key === 'ArrowLeft') moveViewer(-1);}}>
        <DialogTitle>{viewing?.alt || t.pages.gallery.title}</DialogTitle>
        <DialogDescription className="sr-only">{content?.intro || t.pages.gallery.intro}</DialogDescription>
        {viewing && <img src={viewing.url} alt={viewing.alt} className="hall-full-photo"/>}
        <div className="flex items-center justify-between gap-4"><Button variant="ghost" size="icon" aria-label={labels[2]} onClick={() => moveViewer(-1)}><ArrowLeft/></Button><span>{(open ?? 0) + 1} / {photos.length}</span><Button variant="ghost" size="icon" aria-label={labels[3]} onClick={() => moveViewer(1)}><ArrowRight/></Button></div>
      </DialogContent>
    </Dialog>
  </section>;
}
