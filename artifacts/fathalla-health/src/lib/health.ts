import { dailyLimits, DIABETES, type DailyLimits } from './health-limits'

export type Product = {
  id: string; barcode: string | null; title: string; category: string | null
  price: number; image_url: string | null
  glycemic_index: number | null; glycemic_load: number | null; sugar_content: number | null
  net_carbs: number | null; sodium_content: number | null; health_score: number | null
  is_gluten_free: boolean | null; is_lactose_free: boolean | null; sat_fat_g?: number | null; serving_size?: string | null
}
/** Unknown label data is not zero. Use n() only when calculating known subtotals. */
export const known = (v: unknown): v is number =>
  v !== null && v !== undefined && v !== '' && Number.isFinite(Number(v)) && Number(v) >= 0
export const n = (v: number | null | undefined) => known(v) ? Number(v) : 0
export const nutrition = (v: number | null | undefined, unit = '') =>
  known(v) ? `${Number(v)}${unit}` : '—'
export type Verdict = 'safe' | 'caution' | 'avoid'

export const CONDITIONS: Record<string, string> = {
  t2d: 'Type 2 Diabetes', t1d: 'Type 1 Diabetes', prediabetes: 'Prediabetes / Insulin Resistance',
  hypertension: 'Hypertension', cardio: 'Cardiovascular / Cholesterol', lactose: 'Lactose Intolerance', celiac: 'Celiac / Gluten Sensitivity',
}

/** One helping that uses this much of a daily limit is "high" (the FDA's 20% daily value rule). */
export const HIGH_SHARE = 0.2

/**
 * Screens an amount of food (servings) against one person's daily limits.
 * Without limits it assumes an adult man.
 */
export function evaluate(p: Product, c: string[] = [], options: { servings?: number; limits?: DailyLimits } = {}) {
  const servings = known(options.servings) && options.servings > 0 ? Number(options.servings) : 1
  const limits = options.limits ?? dailyLimits('man', c)
  const reasons: string[] = []
  let v = 'safe' as Verdict
  let dataComplete = true
  const rank = { safe: 0, caution: 1, avoid: 2 }
  const up = (to: Verdict, why: string) => {
    reasons.push(why)
    if (rank[to] > rank[v]) v = to
  }
  const missing = (name: string) => {
    dataComplete = false
    up('caution', `Missing label data: ${name}. Check the package before choosing.`)
  }
  for (const [value, label] of [
    [p.sugar_content, 'sugar'], [p.net_carbs, 'net carbs'], [p.sodium_content, 'sodium'],
  ] as const) if (!known(value)) missing(label)

  // Screening rules, NOT a diagnosis or a prediction of blood glucose.
  // GI (a property of the food): low <=55, medium 56–69, high >=70. GL grows with the amount eaten.
  const diabetes = c.some(x => DIABETES.includes(x))
  if (diabetes && !known(p.glycemic_index) && !known(p.glycemic_load)) missing('GI or GL')
  if (known(p.glycemic_index)) {
    if (p.glycemic_index >= 70) up(diabetes ? 'avoid' : 'caution', `High glycemic index (${p.glycemic_index})`)
    else if (p.glycemic_index > 55) up('caution', `Moderate glycemic index (${p.glycemic_index})`)
  }
  if (known(p.glycemic_load)) {
    const load = +(p.glycemic_load * servings).toFixed(1)
    if (load >= 20) up(diabetes ? 'avoid' : 'caution', `High glycemic load (${load})`)
    else if (load > 10) up('caution', `Moderate glycemic load (${load})`)
  }
  // The same food is screened differently for a child and an adult, and for one serving and three.
  const share = (name: string, value: number | null | undefined, unit: 'g' | 'mg', max: number, relevant: boolean) => {
    if (!known(value)) return
    const total = +(value * servings).toFixed(1)
    const part = max === 0 ? (total > 0 ? 1.01 : 0) : total / max
    if (part >= HIGH_SHARE)
      up(relevant || part > 1 ? 'avoid' : 'caution', `${name} ${total}${unit} is ${Math.round(part * 100)}% of the daily limit (${max}${unit}).`)
  }
  share('Added sugar', p.sugar_content, 'g', limits.sugar, diabetes)
  if (diabetes) share('Net carbs', p.net_carbs, 'g', limits.carbs, true)
  share('Sodium', p.sodium_content, 'mg', limits.sodium, c.includes('hypertension'))
  if (c.includes('cardio')) {
    if (!known(p.sat_fat_g)) missing('saturated fat')
    else share('Saturated fat', p.sat_fat_g, 'g', limits.satFat, true)
  }
  if (c.includes('lactose')) {
    if (p.is_lactose_free === false) up('avoid', 'Contains lactose')
    else if (p.is_lactose_free !== true) missing('lactose-free status')
  }
  if (c.includes('celiac')) {
    if (p.is_gluten_free === false) up('avoid', 'Contains gluten')
    else if (p.is_gluten_free !== true) missing('gluten-free status')
  }
  if (!reasons.length) reasons.push('No flags under the selected screening rules. Portion size and your clinician’s advice still matter.')
  return { verdict: v, reasons, dataComplete }
}

export const cartTotals = (items: { qty: number; product: Product }[]) => ({
  sugar: items.reduce((s, i) => s + n(i.qty) * n(i.product.sugar_content), 0),
  carbs: items.reduce((s, i) => s + n(i.qty) * n(i.product.net_carbs), 0),
  sodium: items.reduce((s, i) => s + n(i.qty) * n(i.product.sodium_content), 0),
  price: items.reduce((s, i) => s + n(i.qty) * n(i.product.price), 0),
})
