import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'
import { supabaseServer } from '@/lib/supabase/server'
import { type Product } from '@/lib/health'
import { enrichProduct } from '@/lib/product-nutrition'
import { EATER_COOKIE } from '@/lib/health-limits'
import { isSupabaseConfigured } from '@/lib/supabase/config'
import ConnectionNotice from '@/components/ConnectionNotice'
import CartView from '@/components/CartView'

export const dynamic = 'force-dynamic'

export default async function CartPage() {
  if (!isSupabaseConfigured()) return <ConnectionNotice />
  const lang = (await cookies()).get('lang')?.value === 'ar' ? 'ar' : 'en'
  const sb = await supabaseServer()
  const { data: { user } } = await sb.auth.getUser()
  if (!user) redirect('/register')

  const [{ data: profile }, { data }] = await Promise.all([
    sb.from('profiles').select('*').eq('id', user.id).maybeSingle(),
    sb.from('cart_items').select('qty, product:products(*)'),
  ])

  const items: { qty: number; product: Product }[] = (data ?? [])
    .filter((r: any) => r.product)
    .map((r: any) => ({ qty: r.qty as number, product: enrichProduct(r.product as Product) }))
  const c: string[] = profile?.conditions ?? []
  const choice = (await cookies()).get(EATER_COOKIE)?.value

  return (
    <CartView
      initialItems={items}
      conditions={c}
      profile={profile}
      initialChoice={choice}
      userDisplayName={profile?.full_name || user.email || '?'}
      lang={lang}
    />
  )
}
