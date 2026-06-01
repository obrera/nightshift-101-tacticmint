import { Crosshair, Eraser, Flag, Flame, Mountain, Skull } from 'lucide-react'

import type { BossAnchor, EncounterState, EncounterTool } from '@/tacticmint/util/tacticmint-types'

import { Button } from '@/core/ui/button'
import { Input } from '@/core/ui/input'
import { Label } from '@/core/ui/label'
import { Slider } from '@/core/ui/slider'
import { bossAnchorLabels, toolLabels } from '@/tacticmint/util/encounter-state'

const toolIcons: Record<EncounterTool, typeof Mountain> = {
  boss: Skull,
  erase: Eraser,
  hazard: Flame,
  objective: Flag,
  spawn: Crosshair,
  terrain: Mountain,
}

export function TacticMintControls({
  onChange,
  state,
}: {
  onChange: (state: EncounterState) => void
  state: EncounterState
}) {
  const setModifier = (key: keyof EncounterState['modifiers'], value: BossAnchor | number) => {
    onChange({ ...state, modifiers: { ...state.modifiers, [key]: value } })
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1">
          <span className="text-xs font-medium text-zinc-300">Encounter</span>
          <Input
            className="border-white/20 bg-zinc-950/70 text-zinc-50"
            onChange={(event) => onChange({ ...state, name: event.target.value })}
            value={state.name}
          />
        </label>
        <label className="space-y-1">
          <span className="text-xs font-medium text-zinc-300">Seed</span>
          <Input
            className="border-white/20 bg-zinc-950/70 text-zinc-50"
            onChange={(event) => onChange({ ...state, seed: event.target.value })}
            value={state.seed}
          />
        </label>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {(Object.keys(toolLabels) as EncounterTool[]).map((tool) => {
          const Icon = toolIcons[tool]

          return (
            <Button
              className={[
                'h-10 flex-col gap-0',
                state.selectedTool === tool ? '' : 'border-white/20 text-zinc-200',
              ].join(' ')}
              key={tool}
              onClick={() => onChange({ ...state, selectedTool: tool })}
              title={toolLabels[tool]}
              type="button"
              variant={state.selectedTool === tool ? 'default' : 'outline'}
            >
              <Icon />
              <span className="text-[0.6rem]">{toolLabels[tool]}</span>
            </Button>
          )
        })}
      </div>
      <label className="block space-y-1">
        <span className="text-xs font-medium text-zinc-300">Boss Anchor</span>
        <select
          className="h-8 w-full rounded-md border border-white/10 bg-zinc-950 px-2 text-xs text-zinc-100"
          onChange={(event) => setModifier('bossAnchor', event.target.value as BossAnchor)}
          value={state.modifiers.bossAnchor}
        >
          {(Object.keys(bossAnchorLabels) as BossAnchor[]).map((anchor) => (
            <option key={anchor} value={anchor}>
              {bossAnchorLabels[anchor]}
            </option>
          ))}
        </select>
      </label>
      {[
        ['waveCount', 'Waves', 1, 8],
        ['elitePatrols', 'Elite Patrols', 0, 6],
        ['environmentalPressure', 'Pressure', 0, 8],
        ['lootBias', 'Loot Bias', 0, 8],
      ].map(([key, label, min, max]) => (
        <div className="space-y-2" key={key}>
          <div className="flex items-center justify-between">
            <Label className="text-zinc-300">{label}</Label>
            <span className="text-xs text-lime-300">{state.modifiers[key as keyof EncounterState['modifiers']]}</span>
          </div>
          <Slider
            max={max as number}
            min={min as number}
            onValueChange={(nextValue) =>
              setModifier(key as keyof EncounterState['modifiers'], Array.isArray(nextValue) ? nextValue[0] : nextValue)
            }
            value={[state.modifiers[key as keyof EncounterState['modifiers']] as number]}
          />
        </div>
      ))}
    </div>
  )
}
