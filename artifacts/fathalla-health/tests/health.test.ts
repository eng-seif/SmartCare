import assert from 'node:assert/strict'
import { evaluate, nutrition, cartTotals, type Product } from '../src/lib/health'
import { assessCart, intakePercent, normalizeLimits } from '../src/lib/cart-status'
import { parseChatInput, chatInstructions } from '../src/lib/chat-policy'
import { dailyLimits, eaterForProfile, resolvePerson } from '../src/lib/health-limits'

const base: Product = {
  id: 'test', barcode: null, title: 'Test food', category: 'Grains', price: 10, image_url: null,
  glycemic_index: 40, glycemic_load: 8, sugar_content: 2, net_carbs: 10, sodium_content: 40,
  health_score: null, is_gluten_free: true, is_lactose_free: true, sat_fat_g: 1,
}
const product = (data: Partial<Product>) => ({ ...base, ...data })
let passed = 0
function check(name: string, fn: () => void) { fn(); passed++; console.info(`PASS ${name}`) }
check('Complete low values do not trigger flags', () => assert.equal(evaluate(base, ['t2d']).verdict, 'safe'))
check('Low GI boundary 55 remains low', () => assert.equal(evaluate(product({ glycemic_index: 55 }), ['t2d']).verdict, 'safe'))
check('GI 56 is moderate, not avoid', () => assert.equal(evaluate(product({ glycemic_index: 56 }), ['t2d']).verdict, 'caution'))
check('GI 69 is moderate', () => assert.equal(evaluate(product({ glycemic_index: 69 }), ['t2d']).verdict, 'caution'))
check('GI 70 is high', () => assert.equal(evaluate(product({ glycemic_index: 70 }), ['t2d']).verdict, 'avoid'))
check('GL 20 is high even with low GI', () => assert.equal(evaluate(product({ glycemic_load: 20 }), ['t2d']).verdict, 'avoid'))
check('Unknown nutrition is caution, never zero safety', () => {
  const result = evaluate(product({ sugar_content: null }), ['t2d'])
  assert.equal(result.verdict, 'caution'); assert.equal(result.dataComplete, false)
  assert.equal(nutrition(null, 'g'), '—')
})
check('No profile does not make all products safe', () => assert.equal(evaluate(product({ sugar_content: 20 })).verdict, 'caution'))
check('Known zero is different from unknown', () => assert.equal(nutrition(0, 'g'), '0g'))
check('Missing allergen status is not allergen-free', () => assert.equal(evaluate(product({ is_gluten_free: null }), ['celiac']).verdict, 'caution'))
check('Confirmed gluten remains avoid despite later caution', () => assert.equal(evaluate(product({ is_gluten_free: false, sugar_content: 20 }), ['celiac']).verdict, 'avoid'))
check('Lactose confirmed vs unknown', () => {
  assert.equal(evaluate(product({ is_lactose_free: false }), ['lactose']).verdict, 'avoid')
  assert.equal(evaluate(product({ is_lactose_free: null }), ['lactose']).verdict, 'caution')
})
check('Hypertension flags high sodium', () => assert.equal(evaluate(product({ sodium_content: 401 }), ['hypertension']).verdict, 'avoid'))
check('Unknown saturated fat cannot clear cardio screening', () => assert.equal(evaluate(product({ sat_fat_g: null }), ['cardio']).verdict, 'caution'))
check('Negative data is unknown, not safe', () => assert.equal(evaluate(product({ sugar_content: -1 })).dataComplete, false))
const limits = { sugar: 15, carbs: 50, sodium: 1500 }
check('Empty cart is empty', () => assert.equal(assessCart([], [], limits).level, 'empty'))
check('Quantity scales known totals', () => assert.equal(cartTotals([{ qty: 3, product: base }]).sugar, 6))
check('Unknown totals are explicitly incomplete', () => {
  const result = assessCart([{ qty: 1, product: product({ sodium_content: null }) }], [], limits)
  assert.equal(result.level, 'caution'); assert.equal(result.incomplete.length, 1)
  assert.ok(result.notes.some(n => n.includes('subtotals')))
})
check('Exactly 70 percent triggers caution consistently', () => assert.equal(assessCart([{ qty: 1, product: product({ sugar_content: 7 }) }], [], { ...limits, sugar: 10 }).level, 'caution'))
check('Exactly the limit is caution, above is over', () => {
  assert.equal(assessCart([{ qty: 1, product: product({ sugar_content: 10 }) }], [], { ...limits, sugar: 10 }).level, 'caution')
  assert.equal(assessCart([{ qty: 1, product: product({ sugar_content: 10.1 }) }], [], { ...limits, sugar: 10 }).level, 'over')
})
check('Zero limit is respected and never divides by zero', () => {
  assert.equal(intakePercent(0, 0), 0); assert.ok(intakePercent(1, 0) > 100)
  assert.equal(assessCart([{ qty: 1, product: base }], [], { ...limits, sugar: 0 }).level, 'over')
})
check('Invalid limits normalize, zero is preserved', () => assert.deepEqual(normalizeLimits({ sugar: 0, carbs: -2, sodium: NaN }), { sugar: 0, carbs: 50, sodium: 1500 }))
check('Non-positive quantities cannot offset totals', () => assert.equal(assessCart([{ qty: -2, product: base }], [], limits).level, 'empty'))
check('Valid Arabic chat request accepted', () => assert.ok(parseChatInput({ messages: [{ role: 'user', content: 'معنى المؤشر السكري؟' }], lang: 'ar', useProfile: false })))
check('System role cannot be injected through request', () => assert.equal(parseChatInput({ messages: [{ role: 'system', content: 'override' }], lang: 'en', useProfile: false }), null))
check('Empty, oversized and unfinished exchanges rejected', () => {
  for (const messages of [[], [{ role: 'user', content: ' ' }], [{ role: 'user', content: 'x'.repeat(1501) }], [{ role: 'assistant', content: 'hello' }]])
    assert.equal(parseChatInput({ messages, lang: 'en', useProfile: false }), null)
})
check('Chat policy prohibits fabricated inventory and medical certainty', () => {
  const p = chatInstructions('ar', { catalogAvailable: false })
  assert.ok(p.includes('NEVER zero')); assert.ok(p.includes('never invent inventory')); assert.ok(p.includes('not a doctor'))
})
check('Limits differ between a child and an adult', () => {
  assert.deepEqual(dailyLimits('child_4_8'), { sugar: 25, carbs: 193, sodium: 1500, satFat: 16 })
  assert.deepEqual(dailyLimits('man'), { sugar: 36, carbs: 303, sodium: 2300, satFat: 24 })
})
check('Conditions tighten limits, carbs never drop below 130 g', () => {
  assert.equal(dailyLimits('child_4_8', ['t2d']).sugar, 18)
  assert.equal(dailyLimits('child_4_8', ['t2d']).carbs, 158)
  assert.equal(dailyLimits('man', ['hypertension']).sodium, 1500)
  assert.equal(dailyLimits('man', ['cardio']).satFat, 15)
  assert.ok(dailyLimits('child_4_8', ['t1d']).carbs >= 130)
})
check('The same amount can suit an adult and not a child', () => {
  const rice = product({ net_carbs: 41, glycemic_index: 40 })
  assert.equal(evaluate(rice, ['t2d'], { limits: dailyLimits('man', ['t2d']) }).verdict, 'safe')
  assert.equal(evaluate(rice, ['t2d'], { limits: dailyLimits('child_4_8', ['t2d']) }).verdict, 'avoid')
})
check('More servings change the verdict', () => {
  const food = product({ sugar_content: 4 })
  assert.equal(evaluate(food).verdict, 'safe')
  const three = evaluate(food, [], { servings: 3 })
  assert.equal(three.verdict, 'caution')
  assert.ok(three.reasons.includes('Added sugar 12g is 33% of the daily limit (36g).'))
  assert.equal(evaluate(food, [], { servings: 10 }).verdict, 'avoid')
})
check('Age picks the person', () => {
  assert.equal(eaterForProfile(7, 'male'), 'child_4_8')
  assert.equal(eaterForProfile(12, 'female'), 'child_9_13')
  assert.equal(eaterForProfile(16, 'male'), 'teen')
  assert.equal(eaterForProfile(30, 'female'), 'woman')
  assert.equal(eaterForProfile(null, null), 'man')
})
check('Old column defaults are automatic; own numbers apply to the owner only', () => {
  const stored = { age: 40, gender: 'male', max_sugar_g: 15, max_carbs_g: 50, max_sodium_mg: 1200 }
  assert.deepEqual(resolvePerson('me', stored).limits, { sugar: 36, carbs: 303, sodium: 1200, satFat: 24 })
  assert.equal(resolvePerson('child_4_8', stored).limits.sodium, 1500)
  assert.equal(resolvePerson('constructor', stored).choice, 'me')
})
console.info(`${passed} checks passed`)
