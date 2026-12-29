'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { supabaseBrowser } from '@/lib/supabase/client'
import { barcodeCandidates } from '@/lib/barcode'
import { evaluate, known, nutrition, type Product } from '@/lib/health'
import { enrichProduct } from '@/lib/product-nutrition'
import { EATER_COOKIE, resolvePerson, type PersonProfile } from '@/lib/health-limits'
import EaterPicker from './EaterPicker'
import { TONE } from './HealthBadge'
import AddToCartButton from './AddToCartButton'
import ScanSimulator from './ScanSimulator'

export default function Scanner() {
  const video = useRef<HTMLVideoElement>(null)
  const [msg, setMsg] = useState('Point your camera at any grocery item for an instant clinical verdict.')
  const [code, setCode] = useState('')
  const [found, setFound] = useState<Product | null>(null)
  const [conds, setConds] = useState<string[]>([])
  const [profile, setProfile] = useState<PersonProfile>(null)
  const [choice, setChoice] = useState('me')
  const [servings, setServings] = useState(1)
  const result = useRef<HTMLElement>(null)

  useEffect(() => {
    const saved = document.cookie.match(new RegExp(`(?:^|; )${EATER_COOKIE}=([^;]+)`))?.[1]
    if (saved) setChoice(saved)
    const sb = supabaseBrowser()
    sb.auth.getSession().then(({ data: { session } }) => {
      if (!session?.user) return
      sb.from('profiles').select('conditions, age, gender, max_sugar_g, max_carbs_g, max_sodium_mg').eq('id', session.user.id).maybeSingle()
        .then(({ data }) => { if (data) { setProfile(data); setConds(data.conditions ?? []) } })
    }).catch(() => {})
  }, [])

  // The one way a result is shown, whether the camera, the keyboard or the simulator found the product.
  function show(product: Product, barcode: string | null) {
    setFound(enrichProduct(product))
    setServings(1)
    setMsg(barcode ? `Barcode ${barcode} matched.` : 'Product selected.')
  }

  async function lookup(barcode: string) {
    const forms = barcodeCandidates(barcode)
    if (!forms.length) return
    const sb = supabaseBrowser()
    const { data, error } = await sb.from('products').select('*').in('barcode', forms)
    // A failed request is not the same as a product missing from the catalog.
    if (error) { setFound(null); setMsg('Could not check this barcode. Check your connection and try again.'); return }
    const match = forms.map(form => (data as Product[]).find(p => p.barcode === form)).find(Boolean)
    if (match) show(match, forms[0])
    else { setFound(null); setMsg(`No product found for barcode ${forms[0]}.`) }
  }

  useEffect(() => {
    let stream: MediaStream | undefined, stop = false
    async function start() {
      // Chrome on Windows/Linux (and Brave) have no native BarcodeDetector, and some devices expose one that
      // cannot read product barcodes, so fall back to a ZXing-based one in both cases.
      let Detector = (window as any).BarcodeDetector
      const supported: string[] = await Detector?.getSupportedFormats?.().catch(() => []) ?? []
      if (!supported.includes('ean_13')) Detector = ((await import('barcode-detector/ponyfill')) as any).BarcodeDetector
      const det = new Detector({ formats: ['ean_13', 'ean_8', 'upc_a', 'qr_code'] })
      try {
        // The default 640x480 is often too coarse to resolve the bars of a product barcode.
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } } })
      } catch { return setMsg('Camera access was denied. Allow the camera in the address bar, or enter the barcode manually.') }
      if (stop || !video.current) return stream.getTracks().forEach(t => t.stop())
      video.current.srcObject = stream
      await video.current.play()
      setMsg('Point your camera at a barcode. Hold it steady about 15-25 cm away.')
      let failures = 0
      const tick = async () => {
        if (stop || !video.current) return
        const r = await det.detect(video.current).then((found: any[]) => { failures = 0; return found }).catch(() => { failures++; return [] })
        // The reader itself can fail to load (e.g. offline); say so instead of scanning forever.
        if (failures === 10) setMsg('Automatic reading is not working on this device. Enter the barcode manually.')
        if (r[0]) { await lookup(r[0].rawValue); setTimeout(tick, 2500); return }
        setTimeout(tick, 200)
      }
      tick()
    }
    start().catch(() => setMsg('Could not start the scanner. Enter the barcode manually.'))
    return () => { stop = true; stream?.getTracks().forEach(t => t.stop()) }
  }, [])

  const person = resolvePerson(choice, profile, conds)
  const v = found ? evaluate(found, conds, { servings, limits: person.limits }) : null
  const t = v ? TONE[v.verdict] : null
  const amount = (value: number | null | undefined, unit: string) =>
    nutrition(known(value) ? +(value * servings).toFixed(1) : value, unit)
  const step = 'w-11 h-11 rounded-lg bg-surface-container-highest flex items-center justify-center disabled:opacity-40'
  return (
    <div className="w-full max-w-[1440px] mx-auto px-4 md:px-margin-tablet lg:px-margin-desktop py-space-md">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-desktop items-start">
        <section className="lg:col-span-6 flex flex-col gap-space-md">
          <div className="relative bg-inverse-surface rounded-xl overflow-hidden shadow-xl aspect-[4/3] sm:aspect-[16/11] flex items-center justify-center">
            <video ref={video} playsInline muted className="absolute inset-0 w-full h-full object-cover opacity-60" />
            <div className="relative z-10 w-64 h-44 sm:w-80 sm:h-52">
              {['top-0 left-0 border-t-2 border-l-2 rounded-tl-sm', 'top-0 right-0 border-t-2 border-r-2 rounded-tr-sm', 'bottom-0 left-0 border-b-2 border-l-2 rounded-bl-sm', 'bottom-0 right-0 border-b-2 border-r-2 rounded-br-sm']
                .map(c => <div key={c} className={`absolute w-6 h-6 border-primary-container ${c}`}></div>)}
              <div className="absolute top-1/2 w-full h-0.5 bg-gradient-to-r from-transparent via-primary-container to-transparent animate-[bounce_2.5s_infinite]" style={{ boxShadow: '0 0 12px var(--color-primary-container)' }}></div>
            </div>
          </div>
          <div className="flex items-center gap-space-sm px-space-md py-space-sm bg-surface-container-low rounded-lg">
            <span className="material-symbols-outlined text-primary text-xl shrink-0">info</span>
            <p className="font-body-md text-body-md text-on-surface-variant">{msg}</p>
          </div>
          <form onSubmit={e => { e.preventDefault(); lookup(code.trim()) }} className="flex gap-space-sm">
            <input value={code} onChange={e => setCode(e.target.value)} placeholder="Enter barcode, e.g. 6221000111001" inputMode="numeric"
              className="flex-1 h-12 px-space-md rounded-lg bg-surface-container-low text-on-surface font-metric-label focus:outline-none focus:ring-2 focus:ring-primary-container" />
            <button className="h-12 px-space-lg rounded-lg bg-inverse-surface text-inverse-on-surface font-title-md flex items-center gap-space-xs" type="submit">
              <span className="material-symbols-outlined text-xl">keyboard</span>Look up
            </button>
          </form>
          <ScanSimulator onPick={p => {
            show(p, p.barcode)
            // Scroll once the list has closed, otherwise the target position is measured too early.
            requestAnimationFrame(() => result.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
          }} />
        </section>

        <section ref={result} className="lg:col-span-6 scroll-mt-24">
          {found && v && t ? (
            <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-md flex flex-col gap-space-lg border border-surface-variant/40">
              <div className={`${t.soft} rounded-xl p-space-md flex items-center gap-space-md`}>
                <div className={`w-12 h-12 rounded-full text-white flex items-center justify-center shrink-0 ${t.dot}`}><span className="material-symbols-outlined text-3xl">{v.verdict === 'safe' ? 'verified' : 'warning'}</span></div>
                <div className="flex flex-col">
                  <span className={`font-label-sm uppercase tracking-wider font-bold ${t.text}`}>Profile Match</span>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">{t.title}</h2>
                </div>
              </div>
              <div className="flex items-start justify-between gap-space-md">
                <div>
                  <h1 className="font-headline-md text-headline-md text-on-surface font-bold">{found.title}</h1>
                  {found.barcode && <span className="font-metric-label text-metric-label text-on-surface-variant">CODE: {found.barcode}</span>}
                </div>
                <span className="font-metric-display text-metric-display text-primary font-bold">{Number(found.price).toFixed(2)} <span className="font-label-md text-on-surface">EGP</span></span>
              </div>
              <EaterPicker choice={person.choice} eater={person.eater} limits={person.limits} hasProfile={!!profile} onChange={setChoice} />
              <div className="flex flex-wrap items-center justify-between gap-space-sm">
                <div className="flex flex-col">
                  <span className="font-title-md text-on-surface font-semibold">Servings you will eat</span>
                  {found.serving_size && <span className="text-xs text-on-surface-variant"><span>One serving</span>: <span>{found.serving_size}</span></span>}
                </div>
                <div className="flex items-center gap-space-sm">
                  <button type="button" className={step} disabled={servings <= 1} onClick={() => setServings(servings - 1)} aria-label="Fewer servings"><span className="material-symbols-outlined">remove</span></button>
                  <span className="w-8 text-center font-metric-display text-metric-display text-on-surface font-bold" aria-live="polite">{servings}</span>
                  <button type="button" className={step} disabled={servings >= 10} onClick={() => setServings(servings + 1)} aria-label="More servings"><span className="material-symbols-outlined">add</span></button>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-space-sm">
                {[['Sugar', amount(found.sugar_content, 'g')], ['Net Carbs', amount(found.net_carbs, 'g')], ['Sodium', amount(found.sodium_content, 'mg')], ['Glycemic Index', nutrition(found.glycemic_index)]].map(([k, val]) => (
                  <div key={k} className="bg-surface-container-low p-space-md rounded-xl border border-surface-variant/30"><span className="font-label-sm text-on-surface-variant uppercase font-medium">{k}</span><div className="font-metric-display text-metric-display text-on-surface font-bold">{val}</div></div>
                ))}
              </div>
              {v.reasons.length > 0 && <ul className="list-disc ps-5 font-body-md text-error">{v.reasons.map(r => <li key={r}>{r}</li>)}</ul>}
              <div className="flex flex-col sm:flex-row gap-space-sm">
                <AddToCartButton key={found.id} productId={found.id} label="Add to Cart Now" className="w-full sm:flex-1" />
                <Link href={`/product/${found.id}`} className="h-12 px-space-lg bg-inverse-surface text-inverse-on-surface font-title-md rounded-lg flex items-center justify-center gap-space-xs">
                  <span className="material-symbols-outlined text-xl">swap_horiz</span>Alternatives
                </Link>
              </div>
            </div>
          ) : (
            <div className="bg-surface-container-lowest rounded-xl p-space-lg border border-surface-variant/40 text-secondary font-body-lg">Scan a barcode to see the clinical verdict here.</div>
          )}
        </section>
      </div>
    </div>
  )
}
