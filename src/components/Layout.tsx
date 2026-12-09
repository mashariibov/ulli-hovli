import { LangSwitcher } from "@/components/LangSwitcher";
import { CurrencySwitcher } from "@/components/CurrencySwitcher";
import { useSiteT, useSiteLang, useSiteText } from "@/i18n/store";
import { UI } from "@/i18n/ui";
const navKey = (to: string) => to.slice(1) as keyof ReturnType<typeof useSiteT>["nav"];
import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { NAV, FOOTER_NAV, SITE } from "@/lib/site";
import { usePageContent } from "./Content";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "./ui/button";
import { useAccount } from "@/hooks/use-account";
import { CalendarDays, UserRound, Menu, X, LogOut, Send } from "lucide-react";

export function Header() {
  const [open, setOpen] = useState(false);
  const text = useSiteText();
  const t = useSiteT();
  const lang = useSiteLang();
  const {data:account} = useAccount();
  const queryClient=useQueryClient();
  const navigate=useNavigate();
  async function signOut(){await queryClient.cancelQueries();queryClient.clear();await supabase.auth.signOut();navigate({to:"/auth",replace:true});}
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-4">
        <Link to="/" className="font-display text-2xl font-semibold text-foreground">
          Ulli Hovli <span className="text-primary">·</span> <span className="text-sm font-sans uppercase tracking-[0.2em] text-muted-foreground">{text("Turkmen Fortress")}</span>
        </Link>
        <nav className="order-last hidden w-full flex-wrap items-center justify-center gap-4 xl:flex">
          {[...NAV, ...FOOTER_NAV].map((n) => (
            <Link key={n.to} to={n.to} className="max-w-full break-words text-center text-sm text-foreground/80 hover:text-primary" activeProps={{ className: "text-primary" }}>
              {t.nav[navKey(n.to)]}
            </Link>
          ))}
        </nav>
        <div className="flex w-full flex-wrap items-center justify-end gap-2 sm:w-auto">
          <Button asChild className="order-last h-auto min-h-9 w-full whitespace-normal text-center sm:order-none sm:w-auto sm:max-w-56">
            <Link to="/book" onClick={() => setOpen(false)}><CalendarDays/><span>{t.ui.book}</span></Link>
          </Button>
          <LangSwitcher />
          <CurrencySwitcher />
          {!account ? <Button asChild variant="outline" className="px-2 sm:px-4"><Link to="/auth" aria-label={UI[lang].nav.signIn} title={UI[lang].nav.signIn}><UserRound/><span className="hidden sm:inline">{UI[lang].nav.signIn}</span></Link></Button> : <><Button asChild variant="outline" className="px-2 sm:px-4"><Link to={account.isAdmin?"/admin":"/account"} aria-label={account.isAdmin?UI[lang].nav.admin:UI[lang].nav.account} title={account.isAdmin?UI[lang].nav.admin:UI[lang].nav.account}><UserRound/><span className="hidden sm:inline">{account.isAdmin?UI[lang].nav.admin:UI[lang].nav.account}</span></Link></Button><Button variant="ghost" size="icon" aria-label={UI[lang].nav.signOut} onClick={signOut}><LogOut/></Button></>}
          <Button variant="ghost" size="icon" className="xl:hidden" onClick={()=>setOpen(!open)} aria-label={open ? t.ui.close : t.ui.menu} aria-expanded={open} aria-controls="header-mobile-navigation">{open?<X/>:<Menu/>}</Button>
        </div>
      </div>
      {open && (
        <nav id="header-mobile-navigation" className="flex max-h-[55dvh] flex-col gap-3 overflow-y-auto border-t px-5 py-4 xl:hidden">
          {[...NAV, ...FOOTER_NAV].map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)}>{t.nav[navKey(n.to)]}</Link>
          ))}
          <Link to="/book" onClick={() => setOpen(false)} className="font-semibold text-primary">{t.ui.book}</Link>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  const t = useSiteT();
  return (
    <footer className="bg-night text-night-foreground">
      <div className="ornament" />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-3xl">Ulli Hovli</p>
          <p className="mt-2 text-sm opacity-70">{t.ui.tagline}</p>
          <p className="mt-4 text-sm opacity-70">{t.ui.address}</p>
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm">
          {[...NAV, ...FOOTER_NAV].map((n) => (
            <Link key={n.to} to={n.to} className="opacity-80 hover:text-gold">{t.nav[navKey(n.to)]}</Link>
          ))}
        </div>
        <div className="text-sm opacity-80">
          <p>{SITE.phone}</p>
          <p>{SITE.email}</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram — @ullihovli" className="inline-flex items-center gap-2 opacity-80 transition-colors hover:text-gold">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-night-foreground/25 transition-colors hover:border-gold"><svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg></span>
              <span>@ullihovli</span>
            </a>
            <a href={SITE.instagramOfficial} target="_blank" rel="noopener noreferrer" aria-label="Instagram — @ullihovliofficial" className="inline-flex items-center gap-2 opacity-80 transition-colors hover:text-gold">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-night-foreground/25 transition-colors hover:border-gold"><svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg></span>
              <span>@ullihovliofficial</span>
            </a>
            <a href={SITE.telegram} target="_blank" rel="noopener noreferrer" aria-label="Telegram — @ullihovli" className="inline-flex items-center gap-2 opacity-80 transition-colors hover:text-gold">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-night-foreground/25 transition-colors hover:border-gold"><Send className="h-4 w-4" aria-hidden="true" /></span>
              <span>@ullihovli</span>
            </a>
          </div>
          <Link to="/book" className="mt-4 inline-block rounded-md bg-primary px-4 py-2 font-semibold text-primary-foreground">{t.ui.planBook}</Link>

        </div>
      </div>
      <p className="pb-6 text-center text-xs opacity-50">© {new Date().getFullYear()} Ulli Hovli. {t.ui.rights}</p>
    </footer>
  );
}

export function PageHero({ eyebrow, title, intro, image }: { eyebrow: string; title: string; intro?: string | undefined; image?: string | undefined }) {
  const content = usePageContent();
  title = content?.title || title;
  intro = content?.intro || intro;
  return (
    <section className="relative overflow-hidden bg-night text-night-foreground">
      {image && <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />}
      {image && <div className="hero-scrim absolute inset-0" />}
      <div className="relative mx-auto max-w-5xl px-5 py-24 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gold">{eyebrow}</p>
        <h1 className="mt-4 text-5xl md:text-6xl">{title}</h1>
        {intro && <p className="mx-auto mt-5 max-w-2xl text-lg opacity-85">{intro}</p>}
      </div>
    </section>
  );
}

export function Section({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`mx-auto max-w-6xl px-5 py-16 ${className}`}>{children}</section>;
}

export function BookCta() {
  const t = useSiteT();
  return (
    <section className="bg-secondary">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-5 py-14 text-center">
        <h2 className="text-4xl">{t.ui.ctaTitle}</h2>
        <p className="text-muted-foreground">{t.ui.ctaText}</p>
        <Link to="/book" className="rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary/90">{t.ui.book}</Link>
      </div>
    </section>
  );
}
