import type { BossAnchor, EncounterCell, EncounterCellKind, EncounterState, EncounterTool } from './tacticmint-types'

export const boardSize = 7

export const toolLabels: Record<EncounterTool, string> = {
  boss: 'Boss',
  erase: 'Erase',
  hazard: 'Hazard',
  objective: 'Objective',
  spawn: 'Spawn',
  terrain: 'Terrain',
}

export const cellGlyphs: Record<EncounterCellKind, string> = {
  boss: 'B',
  hazard: 'H',
  objective: 'O',
  spawn: 'S',
  terrain: 'T',
}

export const bossAnchorLabels: Record<BossAnchor, string> = {
  citadel: 'Citadel tyrant',
  gatekeeper: 'Gatekeeper',
  'void-priest': 'Void priest',
  'war-engine': 'War engine',
}

export const initialEncounterState: EncounterState = {
  cells: [
    { id: 'spawn-0-6', kind: 'spawn', x: 0, y: 6 },
    { id: 'spawn-6-6', kind: 'spawn', x: 6, y: 6 },
    { id: 'objective-3-3', kind: 'objective', x: 3, y: 3 },
    { id: 'terrain-2-2', kind: 'terrain', x: 2, y: 2 },
    { id: 'terrain-4-2', kind: 'terrain', x: 4, y: 2 },
    { id: 'hazard-1-4', kind: 'hazard', x: 1, y: 4 },
    { id: 'hazard-5-4', kind: 'hazard', x: 5, y: 4 },
    { id: 'boss-3-0', kind: 'boss', x: 3, y: 0 },
  ],
  modifiers: {
    bossAnchor: 'gatekeeper',
    elitePatrols: 2,
    environmentalPressure: 3,
    lootBias: 4,
    waveCount: 4,
  },
  name: 'Blackline Relay',
  seed: 'NS101-TM',
  selectedTool: 'terrain',
}

export function cellKey(x: number, y: number) {
  return `${x}:${y}`
}

export function getCellAt(cells: EncounterCell[], x: number, y: number) {
  return cells.find((cell) => cell.x === x && cell.y === y)
}

export function placeEncounterCell(state: EncounterState, x: number, y: number): EncounterState {
  const nextCells = state.cells.filter((cell) => cell.x !== x || cell.y !== y)

  if (state.selectedTool === 'erase') {
    return { ...state, cells: nextCells }
  }

  return {
    ...state,
    cells: [
      ...nextCells.filter((cell) => state.selectedTool !== 'boss' || cell.kind !== 'boss'),
      { id: `${state.selectedTool}-${x}-${y}`, kind: state.selectedTool, x, y },
    ],
  }
}

export function sortEncounterCells(cells: EncounterCell[]) {
  return [...cells].sort((a, b) => a.y - b.y || a.x - b.x || a.kind.localeCompare(b.kind))
}
