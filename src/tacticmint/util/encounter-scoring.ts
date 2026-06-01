import type { EncounterMetrics, EncounterRuntimeReadiness, EncounterState } from './tacticmint-types'

export function getRuntimeReadiness({
  baseUrl,
  connected,
  metadataUrl,
  state,
}: {
  baseUrl: string
  connected: boolean
  metadataUrl: string
  state: EncounterState
}): EncounterRuntimeReadiness {
  const hasBoss = countKind(state, 'boss') === 1
  const hasSpawn = countKind(state, 'spawn') > 0
  const hasObjective = countKind(state, 'objective') > 0
  const onTargetDomain = baseUrl.includes('tacticmint101.colmena.dev') || baseUrl.includes('localhost')
  const checks = [
    { label: 'Wallet signer', ok: connected, value: connected ? 'connected' : 'browser wallet required' },
    { label: 'Boss anchor', ok: hasBoss, value: hasBoss ? state.modifiers.bossAnchor : 'place one boss tile' },
    { label: 'Spawn path', ok: hasSpawn, value: hasSpawn ? 'active' : 'place a spawn tile' },
    { label: 'Objective', ok: hasObjective, value: hasObjective ? 'tracked' : 'place an objective tile' },
    { label: 'Metadata route', ok: metadataUrl.includes('/api/metadata/'), value: metadataUrl },
    { label: 'Deployment base', ok: onTargetDomain, value: baseUrl },
  ]

  return { canMint: checks.every((check) => check.ok), checks }
}

export function simulateEncounter(state: EncounterState): EncounterMetrics {
  const hazards = countKind(state, 'hazard')
  const objectives = countKind(state, 'objective')
  const spawns = countKind(state, 'spawn')
  const terrain = countKind(state, 'terrain')
  const hasBoss = countKind(state, 'boss') > 0
  const density = state.cells.length / 49
  const pressure = state.modifiers.environmentalPressure
  const waves = state.modifiers.waveCount
  const elites = state.modifiers.elitePatrols

  const threat = clamp(waves * 10 + elites * 9 + hazards * 6 + pressure * 7 + (hasBoss ? 16 : 0) - terrain * 2)
  const synergy = clamp(
    objectives * 13 + spawns * 8 + terrain * 4 + (hasBoss ? 8 : 0) - Math.abs(hazards - objectives) * 5,
  )
  const loot = clamp(state.modifiers.lootBias * 9 + threat * 0.35 + objectives * 7 + elites * 5)
  const readiness = clamp(30 + spawns * 12 + objectives * 10 + (hasBoss ? 15 : -12) + terrain * 2 - hazards * 3)
  const rarityScore = clamp(threat * 0.38 + synergy * 0.25 + loot * 0.3 + density * 20)

  return {
    loot,
    rarity: rarityFromScore(rarityScore),
    readiness,
    synergy,
    threat,
    timeToClear: Math.max(8, Math.round(12 + waves * 4 + elites * 3 + hazards * 2 + pressure * 2 - terrain)),
  }
}

function clamp(value: number, min = 0, max = 100) {
  return Math.max(min, Math.min(max, Math.round(value)))
}

function countKind(state: EncounterState, kind: string) {
  return state.cells.filter((cell) => cell.kind === kind).length
}

function rarityFromScore(score: number) {
  if (score >= 86) return 'Mythic'
  if (score >= 70) return 'Legendary'
  if (score >= 52) return 'Rare'
  if (score >= 35) return 'Uncommon'
  return 'Common'
}
