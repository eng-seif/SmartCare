'use client'

import { useState } from 'react'
import { supabaseBrowser } from '@/lib/supabase/client'
import { translate } from '@/lib/i18n-ar'
import type { Product } from '@/lib/health'

/** Stand-in for the camera: pick a catalog product as if its barcode had just been scanned. */
export default function ScanSimulator({ onPick }: { onPick: (product: Product) => void }) {
  const [open, setOpen] = useState(false)
  const [products, setProducts] = useState<Product[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [query, setQuery] = useState('')

  async function load() {
    setFailed(false)
    const { data, error } = await supabaseBrowser().from('products').select('*').order('title')
    if (error) setFailed(true)
    else setProducts(data as Product[])
  }

  function toggle() {
    if (!open) { setQuery(''); load() }
    setOpen(!open)
  }

  const q = query.trim().toLowerCase()
  // Match the English name or the Arabic one shown on the Arabic site.
  const shown = products?.filter(p => `${p.title} ${translate(p.title)}`.toLowerCase().includes(q)) ?? []

  return (
    <div className="flex flex-col gap-space-sm">
      <button type="button" onClick={toggle} aria-expanded={open} aria-controls="scan-simulator"
        className="h-12 px-space-lg rounded-lg bg-primary-container text-on-primary font-title-md text-title-md font-bold flex items-center justify-center gap-space-xs shadow-sm">
        <span className="material-symbols-outlined text-xl" aria-hidden="true">barcode_scanner</span>
        <span>{open ? 'Close simulator' : 'Scan simulator'}</span>
      </button>
      {open && (
        <div id="scan-simulator" className="rounded-xl border border-surface-variant/40 bg-surface-container-lowest p-space-md flex flex-col gap-space-sm">
          <p className="font-body-md text-body-md text-on-surface-variant">Pick a product to see its result as if you had scanned it.</p>
          {failed ? (
            <div role="alert" className="flex flex-wrap items-center gap-space-sm text-error font-body-md">
              <span>Could not load products.</span>
              <button type="button" onClick={load} className="underline font-bold">Try again</button>
            </div>
          ) : !products ? (
            <p className="font-body-md text-on-surface-variant">Loading products...</p>
          ) : (
            <>
              <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products" aria-label="Search products"
                className="h-11 px-space-md rounded-lg bg-surface-container-low text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container" />
              <ul className="max-h-80 overflow-y-auto flex flex-col gap-space-xs">
                {shown.map(p => (
                  <li key={p.id}>
                    <button type="button" onClick={() => { setOpen(false); onPick(p) }}
                      className="w-full flex items-center gap-space-md p-space-sm rounded-lg bg-surface-container-low hover:bg-surface-container text-start">
                      <span className="w-12 h-12 shrink-0 rounded-lg bg-white overflow-hidden flex items-center justify-center">
                        {p.image_url
                          ? <img src={p.image_url} alt="" className="w-full h-full object-cover" />
                          : <span className="material-symbols-outlined text-2xl text-secondary" aria-hidden="true">shopping_basket</span>}
                      </span>
                      <span className="flex-1 min-w-0 font-title-md text-title-md text-on-surface">{p.title}</span>
                      <span className="whitespace-nowrap font-body-md text-on-surface-variant">{Number(p.price).toFixed(2)} <span>EGP</span></span>
                    </button>
                  </li>
                ))}
              </ul>
              {!shown.length && <p className="font-body-md text-on-surface-variant">No matching products.</p>}
            </>
          )}
        </div>
      )}
    </div>
  )
}
