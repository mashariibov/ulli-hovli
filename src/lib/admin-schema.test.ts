import {describe,it,expect} from 'vitest';
import {canSetStatus,PAGE_SLUGS} from './admin-schema';
describe('Administration rules',()=>{it('covers all 15 site sections',()=>{expect(PAGE_SLUGS).toHaveLength(15);expect(PAGE_SLUGS).toContain('gallery');expect(PAGE_SLUGS).toContain('book');});it('admin cannot confirm before guest approval',()=>{expect(canSetStatus('Confirmed',100000)).toBe(false);});it('guest approval requires a final price',()=>{expect(canSetStatus('Awaiting Guest Approval',null)).toBe(false);expect(canSetStatus('Awaiting Guest Approval',100000)).toBe(true);});});
