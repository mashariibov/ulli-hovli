import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
export function useAccount(){return useQuery({queryKey:['current-account'],queryFn:async()=>{const {data:{user}}=await supabase.auth.getUser();if(!user)return null;const {data:isAdmin}=await supabase.rpc('has_role',{_user_id:user.id,_role:'admin'});const {data:isOwner}=await supabase.rpc('is_site_owner');return {user,isAdmin:!!isAdmin,isOwner:!!isOwner};}});}
