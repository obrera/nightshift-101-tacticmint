import type { EncounterCellKind, EncounterState } from '@/tacticmint/util/tacticmint-types'

import { cellGlyphs, getCellAt } from '@/tacticmint/util/encounter-state'

const cellClasses: Record<EncounterCellKind, string> = {
  boss: 'border-rose-300/50 bg-rose-500/85 text-rose-950 shadow-rose-500/20',
  hazard: 'border-orange-300/50 bg-orange-500/85 text-orange-950 shadow-orange-500/20',
  objective: 'border-sky-300/50 bg-sky-400/85 text-sky-950 shadow-sky-500/20',
  spawn: 'border-lime-200/50 bg-lime-400/85 text-lime-950 shadow-lime-500/20',
  terrain: 'border-slate-300/50 bg-slate-300/80 text-slate-950 shadow-slate-500/20',
}

export function TacticMintMapBoard({
  onPlaceCell,
  state,
}: {
  onPlaceCell: (x: number, y: number) => void
  state: EncounterState
}) {
  return (
    <div className="grid aspect-square w-full grid-cols-7 gap-1 rounded-lg border border-white/10 bg-zinc-950 p-2 shadow-2xl shadow-black/40">
      {Array.from({ length: 49 }, (_, index) => {
        const x = index % 7
        const y = Math.floor(index / 7)
        const cell = getCellAt(state.cells, x, y)

        return (
          <button
            aria-label={`Cell ${x + 1}, ${y + 1}${cell ? ` ${cell.kind}` : ''}`}
            className={[
              'aspect-square rounded-md border text-base font-black transition hover:scale-[1.03] focus-visible:ring-2 focus-visible:ring-lime-300 sm:text-xl',
              cell
                ? `${cellClasses[cell.kind]} shadow-lg`
                : 'border-white/10 bg-zinc-900 text-zinc-700 hover:border-lime-300/50 hover:bg-zinc-800',
            ].join(' ')}
            key={`${x}-${y}`}
            onClick={() => onPlaceCell(x, y)}
            type="button"
          >
            {cell ? cellGlyphs[cell.kind] : ''}
          </button>
        )
      })}
    </div>
  )
}
