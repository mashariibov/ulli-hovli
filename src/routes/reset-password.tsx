import { useSiteLang } from '@/i18n/store';
import { UI } from '@/i18n/ui';
import { createFileRoute } from '@tanstack/react-router';
import { useEffect,useState,type FormEvent } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { pageHead } from '@/lib/site';
export const Route=createFileRoute('/reset-password')({head:()=>pageHead('Reset password','Reset your Ulli Hovli administrator password.'),component:Reset});
function Reset(){const r=UI[useSiteLang()].reset;const [valid,setValid]=useState(false);const [password,setPassword]=useState('');const [message,setMessage]=useState('');useEffect(()=>{setValid(window.location.hash.includes('type=recovery'));},[]);async function submit(e:FormEvent){e.preventDefault();const {error}=await supabase.auth.updateUser({password});setMessage(error?.message??r.done);}return <form onSubmit={submit} className="mx-auto max-w-md space-y-5 px-5 py-20"><h1 className="text-4xl">{r.title}</h1>{valid?<><input aria-label={r.label} required minLength={8} type="password" className="w-full rounded-md border bg-card p-3" value={password} onChange={e=>setPassword(e.target.value)}/><Button>{r.save}</Button></>:<p>{r.openLink}</p>}<p role="status">{message}</p></form>;}
