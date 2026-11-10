import { createServerFn } from '@tanstack/react-start';
import { getRequestHeader } from '@tanstack/react-start/server';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { createClient } from '@supabase/supabase-js';
import { bookingSchema } from './admin-schema';
import { calculateQuote } from './pricing';
import type { Database } from '@/integrations/supabase/types';
export const submitBooking = createServerFn({method:'POST'}).inputValidator(input=>bookingSchema.parse(input)).handler(async({data})=>{
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 const address=getRequestHeader('cf-connecting-ip')??'local-preview';
 const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(address));
 const key=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
 const {data:allowed,error:limitError}=await supabaseAdmin.rpc('allow_request',{_key:key});
 if(limitError||!allowed)throw new Error('Too many requests. Please try again later.');
 const {count,error:countError}=await supabaseAdmin.from('bookings').select('id',{count:'exact',head:true}).eq('email',data.email).gte('created_at',new Date(Date.now()-3600000).toISOString());
 if(countError) throw new Error('Unable to submit request');
 if((count??0)>=5) throw new Error('Too many requests. Please try again later.');
 const quote=calculateQuote({people:data.adults+data.children,services:data.services,meal:data.meal,rooms:Array.from({length:data.rooms},()=>({guests:data.roomGuests})),nights:data.nights,transport:data.transport});
 const {data:booking,error}=await supabaseAdmin.from('bookings').insert({name:data.name,email:data.email,phone:data.phone,visit_date:data.date,details:data,estimated_total:quote.total}).select('reference,access_token').single();
 if(error) throw new Error('Unable to save request. Please try again.');
 const {notifyAdmin}=await import('./telegram.server');
 await notifyAdmin([`🆕 Yangi bron: ${booking.reference}`,`👤 ${data.name}`,`📞 ${data.phone}`,`✉️ ${data.email}`,`📅 ${data.date} ${data.time}`,`👥 ${data.adults} katta, ${data.children} bola`,`💰 ${quote.total.toLocaleString('ru-RU')} so‘m`,data.notes?`📝 ${data.notes}`:'']);
 return booking;
});
// Called by the guest page after a message is saved; looks up the newest guest message server-side.
export const notifyGuestMessage = createServerFn({method:'POST'}).inputValidator((input:{token:string})=>({token:String(input.token).slice(0,200)})).handler(async({data})=>{
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 const {data:b}=await supabaseAdmin.rpc('guest_booking',{_token:data.token});
 const booking=b as {reference:string;messages:{sender:string;body:string}[]}|null;
 const last=booking?.messages?.filter(m=>m.sender!=='admin').at(-1);
 if(!booking||!last)return {ok:false};
 const {notifyAdmin}=await import('./telegram.server');
 await notifyAdmin([`💬 Mehmondan xabar: ${booking.reference}`,last.body.slice(0,1500)]);
 return {ok:true};
});
export const adminAccess = createServerFn({method:'GET'}).middleware([requireSupabaseAuth]).handler(async({context})=>{
 const {data,error}=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'});
 if(error || !data) throw new Error('Admin access has not been granted to this account.');
 return {userId:context.userId};
});
export const publicContent = createServerFn({method:'GET'}).handler(async()=>{
 const url=process.env['SUPABASE_URL']; const key=process.env['SUPABASE_PUBLISHABLE_KEY'];
 if(!url||!key) throw new Error('Content unavailable');
 const client=createClient<Database>(url,key,{auth:{persistSession:false,autoRefreshToken:false},global:{fetch:(input,init)=>{const headers=new Headers(init?.headers);if(headers.get('Authorization')===`Bearer ${key}`)headers.delete('Authorization');headers.set('apikey',key);return fetch(input,{...init,headers});}}});
 const {data,error}=await client.from('page_content').select('*').eq('published',true);
 if(error) throw new Error('Content unavailable');
 const rows=data??[];
 if(!rows.some(r=>Array.isArray(r.images)&&r.images.length))return rows.map(r=>({...r,images:[]}));
 // Privileged signing is restricted to image paths explicitly published by an administrator.
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 return Promise.all(rows.map(async row=>({...row,images:await Promise.all((Array.isArray(row.images)?row.images:[]).map(async raw=>{const item=raw as {path?:string;alt?:string};if(!item.path)return {url:'',alt:''};const {data}=await supabaseAdmin.storage.from('site-images').createSignedUrl(item.path,3600);return {url:data?.signedUrl??'',alt:item.alt??''};}))})));
});
