import {describe,it,expect} from 'vitest';
import {canSetStatus,PAGE_SLUGS,bookingSchema} from './admin-schema';
describe('Administration rules',()=>{it('covers all 15 site sections',()=>{expect(PAGE_SLUGS).toHaveLength(15);expect(PAGE_SLUGS).toContain('gallery');expect(PAGE_SLUGS).toContain('book');});it('admin cannot confirm before guest approval',()=>{expect(canSetStatus('Confirmed',100000)).toBe(false);});it('guest approval requires a final price',()=>{expect(canSetStatus('Awaiting Guest Approval',null)).toBe(false);expect(canSetStatus('Awaiting Guest Approval',100000)).toBe(true);});});

const booking = {
 date: "2026-12-20", time: "10:00", adults: 2, children: 0, visitType: "Half day (3–4 h)",
 services: ["entry", "horse", "camel", "blacksmith", "carpet", "fishing", "pottery", "archery", "bread", "costume"],
 meal: "none", diet: "", rooms: 0, roomGuests: 2, nights: 1, transport: "No transport needed",
 pickup: "", dropoff: "", name: "Booking test", email: "booking-test@example.com", phone: "+998901234567", language: "English", notes: ""
};
it("accepts all ten available booking activities together", () => {
 expect(bookingSchema.parse(booking).services).toHaveLength(10);
});
it("still rejects unknown activities", () => {
 expect(bookingSchema.safeParse({ ...booking, services: ["unknown"] }).success).toBe(false);
});
