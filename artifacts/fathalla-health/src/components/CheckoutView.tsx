'use client'

import Link from 'next/link'
import type { Product } from '@/lib/health'
import { translate } from '@/lib/i18n-ar'

const card = 'bg-surface-container-lowest rounded-xl p-space-lg shadow-sm border border-surface-variant/40 flex flex-col gap-space-md'
const primary = 'w-full h-12 bg-primary-container hover:bg-primary text-on-primary font-title-md text-title-md font-bold rounded-lg shadow-md flex items-center justify-center gap-space-xs disabled:opacity-60'

/** Order review and confirmation. Prototype only: nothing is charged or delivered. */
export default function CheckoutView({ items, total, notes, ar, done, busy, error, onBack, onConfirm }: {
  items: { qty: number; product: Product }[]
  total: number
  notes: string[]
  ar: boolean
  done: boolean
  busy: boolean
  error: string
  onBack: () => void
  onConfirm: () => void
}) {
  const tx = (en: string) => (ar ? translate(en) : en)
  const money = (value: number) => `${value.toFixed(2)} ${ar ? 'ج.م' : 'EGP'}`

  if (done) return (
    <div dir={ar ? 'rtl' : 'ltr'} data-no-translate className="w-full max-w-xl mx-auto px-4 py-space-xl">
      <div className={`${card} items-center text-center`} role="status">
        <span className="material-symbols-outlined text-6xl text-tertiary" aria-hidden="true">check_circle</span>
        <h1 className="font-headline-md text-headline-md text-on-surface font-bold">{ar ? 'تم تأكيد طلبك' : 'Your order is confirmed'}</h1>
        <p className="font-body-md text-body-md text-on-surface-variant">
          {ar ? 'هذا نموذج تجريبي، فلن يتم أي دفع أو توصيل.' : 'This is a prototype, so nothing will be charged or delivered.'}
        </p>
        <Link href="/" className={primary}>{ar ? 'الرجوع إلى السوق' : 'Back to the market'}</Link>
      </div>
    </div>
  )

  return (
    <div dir={ar ? 'rtl' : 'ltr'} data-no-translate className="w-full max-w-2xl mx-auto px-4 py-space-lg flex flex-col gap-space-lg">
      <h1 className="font-headline-md text-headline-md text-on-surface font-bold">{ar ? 'مراجعة الطلب' : 'Review your order'}</h1>
      <div className={card}>
        <ul className="flex flex-col gap-space-sm">
          {items.map(({ qty, product: p }) => (
            <li key={p.id} className="flex justify-between gap-space-md font-body-md text-body-md text-on-surface">
              <span>{tx(p.title)} × {qty}</span>
              <span className="font-bold whitespace-nowrap">{money(Number(p.price) * qty)}</span>
            </li>
          ))}
        </ul>
        <div className="flex justify-between border-t border-surface-variant/40 pt-space-sm font-title-lg text-title-lg text-on-surface font-bold">
          <span>{ar ? 'الإجمالي' : 'Total'}</span>
          <span>{money(total)}</span>
        </div>
      </div>
      {notes.length > 0 && (
        <div className="rounded-xl bg-primary-fixed/50 p-space-md flex flex-col gap-space-xs">
          <span className="font-title-md text-title-md text-on-surface font-bold">{ar ? 'ملاحظات صحية قبل التأكيد' : 'Health notes before you confirm'}</span>
          {notes.map((note, i) => <p key={i} className="font-body-sm text-body-sm text-on-surface-variant">{tx(note)}</p>)}
        </div>
      )}
      {error && <p role="alert" className="rounded-lg bg-error-container text-on-error-container px-3 py-2 text-sm font-medium">{error}</p>}
      <button type="button" onClick={onConfirm} disabled={busy} className={primary}>
        {busy ? (ar ? 'جارٍ التأكيد...' : 'Confirming...') : (ar ? 'تأكيد الطلب' : 'Confirm order')}
      </button>
      <button type="button" onClick={onBack} disabled={busy} className="text-primary font-semibold underline">
        {ar ? 'الرجوع إلى السلة' : 'Back to basket'}
      </button>
    </div>
  )
}
