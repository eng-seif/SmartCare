'use client'
import { useRouter } from 'next/navigation'
import { EATERS, EATER_COOKIE, type DailyLimits, type Eater, type EaterChoice } from '@/lib/health-limits'
import { translate } from '@/lib/i18n-ar'

/** "Who will eat this?" plus the daily limits that answer gives. Without onChange it refreshes the server page. */
export default function EaterPicker({ choice, eater, limits, hasProfile, onChange, ar }: {
  choice: EaterChoice; eater: Eater; limits: DailyLimits; hasProfile: boolean
  onChange?: (choice: EaterChoice) => void; ar?: boolean
}) {
  const router = useRouter()
  const tx = (en: string) => (ar ? translate(en) : en)
  function pick(next: EaterChoice) {
    document.cookie = `${EATER_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`
    if (onChange) onChange(next)
    else router.refresh()
  }
  const rows = [
    ['Added sugar', `${limits.sugar}g`], ['Net carbs', `${limits.carbs}g`],
    ['Sodium', `${limits.sodium}mg`], ['Saturated fat', `${limits.satFat}g`],
  ]
  return (
    <div className="flex flex-col gap-space-xs p-space-md rounded-xl bg-surface-container-low">
      <label className="flex flex-wrap items-center gap-space-sm font-title-md text-on-surface font-semibold">
        <span>{tx('Who will eat this?')}</span>
        <select value={hasProfile ? choice : eater} onChange={e => pick(e.target.value as EaterChoice)}
          className="flex-1 min-w-48 h-11 px-space-sm rounded-lg bg-surface-container-lowest text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-primary-container">
          {hasProfile && <option value="me">{tx('Me (from my profile)')}</option>}
          {(Object.keys(EATERS) as Eater[]).map(k => <option key={k} value={k}>{tx(EATERS[k].label)}</option>)}
        </select>
      </label>
      <p className="flex flex-wrap gap-x-space-md text-xs text-on-surface-variant">
        <span className="font-semibold">{tx('Daily limits')}</span>
        {rows.map(([k, v]) => <span key={k}><span>{tx(k)}</span> <b>{v}</b></span>)}
      </p>
    </div>
  )
}
