import type { ReactNode } from "react";
import { BookCta, PageHero, Section } from "./Layout";

export function InfoPage({ eyebrow, title, intro, image, children, cta = true }: {
  eyebrow: string; title: string; intro?: string | undefined; image?: string | undefined; children: ReactNode; cta?: boolean;
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} intro={intro} image={image} />
      <Section className="space-y-6 text-lg leading-relaxed [&_h2]:mt-10 [&_h2]:text-3xl [&_li]:ml-5 [&_li]:list-disc [&_p]:text-foreground/85">
        {children}
      </Section>
      {cta && <BookCta />}
    </>
  );
}

/** A card photo; focus is the CSS object-position that keeps its subject in view when cropped. */
export type CardImage = { src: string; focus?: string };

export function Cards({ items, images }: { items: { title: string; text: string; meta?: string }[]; images?: CardImage[][] }) {
  if (images) {
    return (
      <div className={`grid gap-6 sm:grid-cols-2 ${items.length === 2 ? "" : "lg:grid-cols-3"}`}>
        {items.map((i, n) => {
          const pics = images[n] ?? [];
          return (
            <article key={i.title} className="group flex flex-col overflow-hidden rounded-3xl border bg-card shadow-sm transition-shadow duration-300 hover:shadow-lg">
              {pics.length > 0 && (
                <div className={`grid aspect-[4/3] gap-0.5 overflow-hidden ${pics.length > 1 ? "grid-cols-2" : ""}`}>
                  {pics.map((pic, k) => (
                    <img key={pic.src} src={pic.src} alt={k === 0 ? i.title : ""} loading="lazy" className="size-full min-h-0 object-cover transition-transform duration-500 group-hover:scale-105" style={{ objectPosition: pic.focus ?? "50% 50%" }} />
                  ))}
                </div>
              )}
              <div className="flex flex-1 flex-col gap-3 p-6">
                <h3 className="text-2xl leading-tight">{i.title}</h3>
                <p className="text-base text-muted-foreground">{i.text}</p>
                {i.meta && <span className="mt-auto self-start rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">{i.meta}</span>}
              </div>
            </article>
          );
        })}
      </div>
    );
  }
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {items.map((i) => (
        <div key={i.title} className="rounded-lg border bg-card p-6">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-2xl">{i.title}</h3>
            {i.meta && <span className="whitespace-nowrap text-sm font-semibold text-primary">{i.meta}</span>}
          </div>
          <p className="mt-2 text-base text-muted-foreground">{i.text}</p>
        </div>
      ))}
    </div>
  );
}

import { useSiteT } from "@/i18n/store";
import type { InfoKey } from "@/i18n";

/** Info page whose texts come from the selected language dictionary. */
export function DictPage({ page, image, cta = true, before, after, cardImages }: { page: InfoKey; image?: string | undefined; cta?: boolean; before?: ReactNode; after?: ReactNode; cardImages?: CardImage[][] }) {
  const c = useSiteT().pages[page];
  return (
    <InfoPage eyebrow={c.eyebrow} title={c.title} intro={c.intro} image={image} cta={cta}>
      {before}
      {c.body?.map((p) => <p key={p}>{p}</p>)}
      {c.cards && (cardImages ? <Cards items={c.cards} images={cardImages} /> : <Cards items={c.cards} />)}
      {c.sections?.map((s) => <div key={s.h}><h2>{s.h}</h2><p>{s.p}</p></div>)}
      {after}
      {c.note && <p>{c.note}</p>}
    </InfoPage>
  );
}
