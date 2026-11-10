import { createContext, useContext, type ReactNode } from 'react';
import { useLocation } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { publicContent } from '@/lib/admin.functions';
import { Section } from './Layout';
export type ContentRow = {slug:string;title:string;intro:string;body:string;images:{url:string;alt:string}[]};
const ContentContext=createContext<ContentRow[]>([]);
export function ContentProvider({children}:{children:ReactNode}){
 const {data}=useQuery({queryKey:['public-content'],queryFn:()=>publicContent(),refetchInterval:300000});
 return <ContentContext.Provider value={data??[]}>{children}</ContentContext.Provider>;
}
export function usePageContent(){const {pathname}=useLocation();return useContext(ContentContext).find(r=>r.slug===(pathname==='/'?'home':pathname.split('/')[1]));}
export function PageAddition(){const content=usePageContent();if(!content)return null;return <Section className="space-y-6">{content.body&&<div className="whitespace-pre-line text-lg leading-relaxed">{content.body}</div>}{content.images.length>0&&<div className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">{content.images.map((i)=><figure key={i.url}><img src={i.url} alt={i.alt} className="h-auto w-full rounded-md" loading="lazy"/>{i.alt&&<figcaption className="mt-2 text-sm text-muted-foreground">{i.alt}</figcaption>}</figure>)}</div>}</Section>;}
