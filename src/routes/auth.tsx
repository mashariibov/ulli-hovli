import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useEffect, useState, type FormEvent } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { lovable } from '@/integrations/lovable';
import { Button } from '@/components/ui/button';
import { pageHead } from '@/lib/site';
import { useAccount } from '@/hooks/use-account';
import fort from '@/assets/about-image-webp.webp.asset.json';

export const Route = createFileRoute('/auth')({ head: () => pageHead('Sign in & registration', 'Create your Ulli Hovli account or sign in.'), component: Auth });

function Auth() {
  const navigate = useNavigate(); const { data: account } = useAccount();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState(''); const [name, setName] = useState(''); const [password, setPassword] = useState('');
  const [message, setMessage] = useState(''); const [busy, setBusy] = useState(false);
  useEffect(() => { if (account) navigate({ to: account.isAdmin ? '/admin' : '/', replace: true }); }, [account, navigate]);
  async function submit(e: FormEvent) { e.preventDefault(); setBusy(true); setMessage(''); try { if (mode === 'signup') { const { error } = await supabase.auth.signUp({ email, password, options: { data: { display_name: name }, emailRedirectTo: window.location.origin } }); setMessage(error?.message ?? 'Emailingizga tasdiqlash havolasi yuborildi. Havolani ochib, hisobingizni tasdiqlang.'); } else { const { error } = await supabase.auth.signInWithPassword({ email, password }); if (error) setMessage(error.message); } } finally { setBusy(false); } }
  async function social(provider: 'google' | 'lovable') { const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: window.location.origin + '/auth' }); if (result.error) setMessage(result.error.message); }
  const input = 'mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 text-sm';
  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <div className="grid overflow-hidden rounded-3xl border bg-card shadow-xl lg:grid-cols-2">
        <div className="relative hidden min-h-[560px] lg:block">
          <img src={fort.url} alt="Ulli Hovli fortress gate" className="absolute inset-0 h-full w-full object-cover" />
          <div className="hero-scrim absolute inset-0" />
          <div className="absolute inset-x-0 bottom-0 p-10 text-primary-foreground">
            <p className="text-xs tracking-[0.3em]">ULLI HOVLI · KHOREZM</p>
            <h2 className="mt-4 text-4xl leading-tight">Turkman qal’asiga xush kelibsiz</h2>
            <p className="mt-3 max-w-sm text-sm opacity-85">Hisobingiz orqali so‘rovlaringizni kuzating va tashrifingizni rejalashtiring.</p>
          </div>
        </div>
        <div className="p-8 sm:p-12">
          <p className="text-xs tracking-[0.3em] text-primary">ULLI HOVLI</p>
          <h1 className="mt-3 text-4xl">{mode === 'signup' ? 'Ro‘yxatdan o‘tish' : 'Kirish'}</h1>
          <div className="mt-6 grid grid-cols-2 rounded-xl bg-muted p-1">
            {(['login', 'signup'] as const).map(m => <button key={m} type="button" onClick={() => { setMode(m); setMessage(''); }} className={`rounded-lg py-2 text-sm font-medium ${mode === m ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground'}`}>{m === 'login' ? 'Kirish' : 'Ro‘yxatdan o‘tish'}</button>)}
          </div>
          <form onSubmit={submit} className="mt-6 space-y-4 text-sm font-medium">
            {mode === 'signup' && <label className="block">Ism<input aria-label="Ism" required maxLength={150} value={name} onChange={e => setName(e.target.value)} className={input} /></label>}
            <label className="block">Email<input aria-label="Email" required type="email" maxLength={254} value={email} onChange={e => setEmail(e.target.value)} className={input} /></label>
            <label className="block">Parol<input aria-label="Parol" required minLength={8} type="password" autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} value={password} onChange={e => setPassword(e.target.value)} className={input} /></label>
            <Button disabled={busy} className="h-12 w-full" type="submit">{busy ? 'Kutilmoqda…' : mode === 'signup' ? 'Hisob yaratish' : 'Kirish'}</Button>
          </form>
          <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground"><span className="h-px flex-1 bg-border" />yoki<span className="h-px flex-1 bg-border" /></div>
          <div className="grid gap-3">
            <Button variant="outline" className="h-11" onClick={() => social('google')}>Google</Button>
          </div>
          {mode === 'login' && <Button variant="ghost" className="mt-3 w-full" onClick={async () => { if (!email) { setMessage('Email kiriting.'); return; } const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + '/reset-password' }); setMessage(error?.message ?? 'Parolni tiklash havolasi emailingizga yuborildi.'); }}>Parolni unutdingizmi?</Button>}
          {message && <p role="status" className="mt-5 rounded-lg bg-muted p-3 text-sm">{message}</p>}
        </div>
      </div>
    </div>
  );
}
