import type { EncounterMetrics } from '@/tacticmint/util/tacticmint-types'

import { Badge } from '@/core/ui/badge'

export function TacticMintMetricsPanel({ metrics }: { metrics: EncounterMetrics }) {
  const items = [
    ['Threat', metrics.threat],
    ['Loot', metrics.loot],
    ['Clear', `${metrics.timeToClear}m`],
    ['Synergy', metrics.synergy],
    ['Readiness', metrics.readiness],
  ]

  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
      {items.map(([label, value]) => (
        <div className="rounded-lg border border-white/10 bg-zinc-950/70 p-3" key={label}>
          <div className="text-[0.65rem] font-medium text-zinc-500 uppercase">{label}</div>
          <div className="mt-1 text-xl font-black text-zinc-50">{value}</div>
        </div>
      ))}
      <div className="rounded-lg border border-lime-300/20 bg-lime-300/10 p-3 sm:col-span-5">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-zinc-300">Rarity Forecast</span>
          <Badge>{metrics.rarity}</Badge>
        </div>
      </div>
    </div>
  )
}
