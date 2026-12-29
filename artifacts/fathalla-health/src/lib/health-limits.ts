/**
 * Daily screening limits for the person who will eat the food. They change with age, sex and conditions.
 * These are screening targets for a prototype, NOT a prescription: a doctor or dietitian should review them.
 *
 * Sources:
 * - Energy by age/sex and the 130 g carbohydrate minimum: Dietary Guidelines for Americans 2015-2020, appendix 7.
 * - Added sugar: American Heart Association (25 g for ages 2-18 and women, 36 g for men).
 *   With diabetes we also cap it at the WHO's stricter 5% of energy.
 * - Sodium: National Academies 2019 risk-reduction intakes (1500 / 1800 / 2300 mg by age);
 *   capped at the AHA's ideal 1500 mg for hypertension or heart conditions.
 * - Saturated fat: under 10% of energy, or 6% for heart conditions (AHA).
 * - Carbohydrate share (55% of energy, 45% with diabetes) is our choice inside the 45-65% range;
 *   diabetes guidelines set no single figure.
 */
export type Eater = 'child_4_8' | 'child_9_13' | 'teen' | 'man' | 'woman'
export type EaterChoice = Eater | 'me'
export type DailyLimits = { sugar: number; carbs: number; sodium: number; satFat: number }
export const EATER_COOKIE = 'eater'
export const DIABETES = ['t2d', 't1d', 'prediabetes']

export const EATERS: Record<Eater, { label: string; kcal: number; sugar: number; sodium: number }> = {
  child_4_8: { label: 'Child 4–8 years', kcal: 1400, sugar: 25, sodium: 1500 },
  child_9_13: { label: 'Child 9–13 years', kcal: 1700, sugar: 25, sodium: 1800 },
  teen: { label: 'Teen 14–18 years', kcal: 2000, sugar: 25, sodium: 2300 },
  man: { label: 'Adult man', kcal: 2200, sugar: 36, sodium: 2300 },
  woman: { label: 'Adult woman', kcal: 1800, sugar: 25, sodium: 2300 },
}

export function dailyLimits(eater: Eater, conditions: string[] = []): DailyLimits {
  const e = EATERS[eater]
  const diabetes = conditions.some(c => DIABETES.includes(c))
  const heart = conditions.includes('cardio')
  const lowSalt = heart || conditions.includes('hypertension')
  return {
    sugar: Math.round(diabetes ? Math.min(e.sugar, e.kcal * 0.05 / 4) : e.sugar),
    carbs: Math.max(130, Math.round(e.kcal * (diabetes ? 0.45 : 0.55) / 4)),
    sodium: lowSalt ? Math.min(e.sodium, 1500) : e.sodium,
    satFat: Math.round(e.kcal * (heart ? 0.06 : 0.1) / 9),
  }
}

export function eaterForProfile(age: unknown, gender?: string | null): Eater {
  const years = Number(age)
  if (years > 0 && years < 9) return 'child_4_8'
  if (years >= 9 && years < 14) return 'child_9_13'
  if (years >= 14 && years < 19) return 'teen'
  return gender === 'female' ? 'woman' : 'man'
}

export type PersonProfile = {
  age?: unknown; gender?: string | null
  max_sugar_g?: unknown; max_carbs_g?: unknown; max_sodium_mg?: unknown
} | null

// The database gave every account 15 / 50 / 1500 without anyone choosing them, so those count as "automatic".
const COLUMN_DEFAULTS = { sugar: 15, carbs: 50, sodium: 1500 }
export function customLimit(value: unknown, key: keyof typeof COLUMN_DEFAULTS): number | undefined {
  if (value === null || value === undefined || value === '') return undefined
  const v = Number(value)
  return Number.isFinite(v) && v >= 0 && v !== COLUMN_DEFAULTS[key] ? v : undefined
}

/** Limits for the chosen person. A profile's own numbers apply only to its owner ("me"). */
export function resolvePerson(choice: string | undefined, profile: PersonProfile, conditions: string[] = []) {
  const other = choice && Object.hasOwn(EATERS, choice) ? choice as Eater : undefined
  const eater = other ?? eaterForProfile(profile?.age, profile?.gender)
  const limits = dailyLimits(eater, conditions)
  if (!other && profile) {
    limits.sugar = customLimit(profile.max_sugar_g, 'sugar') ?? limits.sugar
    limits.carbs = customLimit(profile.max_carbs_g, 'carbs') ?? limits.carbs
    limits.sodium = customLimit(profile.max_sodium_mg, 'sodium') ?? limits.sodium
  }
  return { choice: (other ?? 'me') as EaterChoice, eater, limits }
}
