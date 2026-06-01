export type BossAnchor = 'citadel' | 'gatekeeper' | 'void-priest' | 'war-engine'

export interface EncounterCell {
  id: string
  kind: EncounterCellKind
  x: number
  y: number
}

export type EncounterCellKind = 'boss' | 'hazard' | 'objective' | 'spawn' | 'terrain'

export interface EncounterMetrics {
  loot: number
  rarity: string
  readiness: number
  synergy: number
  threat: number
  timeToClear: number
}

export interface EncounterModifiers {
  bossAnchor: BossAnchor
  elitePatrols: number
  environmentalPressure: number
  lootBias: number
  waveCount: number
}

export interface EncounterRuntimeReadiness {
  canMint: boolean
  checks: { label: string; ok: boolean; value: string }[]
}

export interface EncounterState {
  cells: EncounterCell[]
  modifiers: EncounterModifiers
  name: string
  seed: string
  selectedTool: EncounterTool
}

export type EncounterTool = 'erase' | EncounterCellKind
