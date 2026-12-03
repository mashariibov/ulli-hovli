import { z } from 'zod';
import { SERVICES, MEALS, TRANSPORT_ROUTES } from './pricing';
export const PAGE_SLUGS = ['home','about','fortress','experiences','food','accommodation','book','transport','gallery','location','reviews','faq','contact','privacy','terms'] as const;
export const STATUSES = ['New Request','Checking Availability','Awaiting Guest Approval','Confirmed','Unavailable','Cancelled'] as const;
export const bookingSchema = z.object({
 date:z.string().regex(/^\d{4}-\d{2}-\d{2}$/),time:z.string().regex(/^\d{2}:\d{2}$/),adults:z.number().int().min(1).max(200),children:z.number().int().min(0).max(200),visitType:z.string().max(100),services:z.array(z.string().refine(id=>SERVICES.some(s=>s.id===id))).max(SERVICES.length).transform(v=>[...new Set(v)]),meal:z.string().refine(id=>MEALS.some(m=>m.id===id)),diet:z.string().max(1000),rooms:z.number().int().min(0).max(50),roomGuests:z.number().int().min(1).max(3),nights:z.number().int().min(1).max(60),transport:z.string().refine(v=>TRANSPORT_ROUTES.includes(v)),pickup:z.string().max(500),dropoff:z.string().max(500),name:z.string().trim().min(1).max(150),email:z.string().email().max(254),phone:z.string().trim().min(1).max(80),language:z.string().max(50),notes:z.string().max(4000)
});
export const contentSchema = z.object({slug:z.enum(PAGE_SLUGS),title:z.string().max(200),intro:z.string().max(2000),body:z.string().max(30000),images:z.array(z.object({path:z.string().regex(/^[a-zA-Z0-9/_\-.]+$/),alt:z.string().max(200)})).max(40),published:z.boolean()});
export function canSetStatus(status:string,price:number|null){return status !== 'Confirmed' && (status !== 'Awaiting Guest Approval' || price !== null);}
