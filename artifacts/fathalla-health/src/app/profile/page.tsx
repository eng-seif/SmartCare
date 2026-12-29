import { redirect } from 'next/navigation'
import { supabaseServer } from '@/lib/supabase/server'
import ProfileForm from '@/components/ProfileForm'
import { customLimit } from '@/lib/health-limits'
import { isSupabaseConfigured } from '@/lib/supabase/config'
import ConnectionNotice from '@/components/ConnectionNotice'

export default async function ProfilePage() {
  if (!isSupabaseConfigured()) return <ConnectionNotice />
  const sb = await supabaseServer()
  const { data: { user } } = await sb.auth.getUser()
  if (!user) redirect('/register')
  const { data: p } = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle()
  return (
    <ProfileForm userId={user.id} email={user.email ?? ''} initial={{
      full_name: p?.full_name ?? '', age: p?.age ?? '', gender: p?.gender ?? 'male', conditions: p?.conditions ?? [],
      max_sugar_g: customLimit(p?.max_sugar_g, 'sugar') ?? '', max_carbs_g: customLimit(p?.max_carbs_g, 'carbs') ?? '', max_sodium_mg: customLimit(p?.max_sodium_mg, 'sodium') ?? '',
    }} />
  )
}
