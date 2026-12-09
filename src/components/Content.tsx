import { createContext, useContext, type ReactNode } from 'react';
import { useLocation } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { publicContent } from '@/lib/admin.functions';
import { Section } from './Layout';
import { useSiteLang } from '@/i18n/store';
import { useCurrency, formatContentPrices } from '@/lib/currency';
export type ContentRow = {slug:string;title:string;intro:string;body:string;images:{url:string;alt:string}[];translations?:unknown};
type PageText={title?:string;intro?:string;body?:string;alts?:string[]};
/** Picks the visitor's language from the admin text's auto-translations, falling back to the original text. */
export function localizeRow(row:ContentRow,lang:string):ContentRow{const t=((row.translations??{}) as Record<string,PageText>)[lang];if(!t)return row;return {...row,title:t.title||row.title,intro:t.intro||row.intro,body:t.body||row.body,images:row.images.map((im,i)=>({...im,alt:t.alts?.[i]||im.alt}))};}
const ContentContext=createContext<ContentRow[]>([]);
export function ContentProvider({children}:{children:ReactNode}){
 const {data}=useQuery({queryKey:['public-content'],queryFn:()=>publicContent(),refetchInterval:300000});
 return <ContentContext.Provider value={data??[]}>{children}</ContentContext.Provider>;
}
export function usePageContent(){const {pathname}=useLocation();const lang=useSiteLang();const currency=useCurrency();const row=useContext(ContentContext).find(r=>r.slug===(pathname==='/'?'home':pathname.split('/')[1]));if(!row)return undefined;const localized=localizeRow(row,lang);return {...localized,title:formatContentPrices(localized.title,currency),intro:formatContentPrices(localized.intro,currency),body:formatContentPrices(localized.body,currency),images:localized.images.map(image=>({...image,alt:formatContentPrices(image.alt,currency)}))};}
export function PageAddition(){const content=usePageContent();const {pathname}=useLocation();if(!content)return null;return <Section className="space-y-6">{content.body&&<div className="whitespace-pre-line text-lg leading-relaxed">{content.body}</div>}{pathname!=='/gallery'&&content.images.length>0&&<div className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">{content.images.map((i)=><figure key={i.url}><img src={i.url} alt={i.alt} className="h-auto w-full rounded-md" loading="lazy"/>{i.alt&&<figcaption className="mt-2 text-sm text-muted-foreground">{i.alt}</figcaption>}</figure>)}</div>}</Section>;}
