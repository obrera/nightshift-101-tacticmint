import type { EncounterState } from './tacticmint-types'

import { initialEncounterState, sortEncounterCells } from './encounter-state'

export function decodeEncounterCode(code: string): EncounterState {
  try {
    const padded = code.replaceAll('-', '+').replaceAll('_', '/') + '='.repeat((4 - (code.length % 4)) % 4)
    const decoded = decodeURIComponent(atob(padded))
    const parsed = JSON.parse(decoded) as EncounterState

    if (!Array.isArray(parsed.cells) || !parsed.modifiers) {
      return initialEncounterState
    }

    return normalizeEncounterState(parsed)
  } catch {
    return initialEncounterState
  }
}

export function encodeEncounterState(state: EncounterState) {
  const payload = encodeURIComponent(JSON.stringify(normalizeEncounterState(state)))
  return btoa(payload).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '')
}

export function normalizeEncounterState(state: EncounterState): EncounterState {
  return {
    ...state,
    cells: sortEncounterCells(state.cells),
    name: state.name.trim() || 'Untitled Encounter',
    seed: state.seed.trim() || 'TACTICMINT',
  }
}
