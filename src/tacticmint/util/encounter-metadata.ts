import type { EncounterState } from './tacticmint-types'

import { simulateEncounter } from './encounter-scoring'
import { bossAnchorLabels } from './encounter-state'

export function createEncounterMetadata({
  artUrl,
  code,
  metadataUrl,
  state,
}: {
  artUrl: string
  code: string
  metadataUrl: string
  state: EncounterState
}) {
  const metrics = simulateEncounter(state)

  return {
    attributes: [
      { trait_type: 'Boss Anchor', value: bossAnchorLabels[state.modifiers.bossAnchor] },
      { trait_type: 'Wave Count', value: state.modifiers.waveCount },
      { trait_type: 'Elite Patrols', value: state.modifiers.elitePatrols },
      { trait_type: 'Environmental Pressure', value: state.modifiers.environmentalPressure },
      { trait_type: 'Threat', value: metrics.threat },
      { trait_type: 'Loot', value: metrics.loot },
      { trait_type: 'Readiness', value: metrics.readiness },
      { trait_type: 'Rarity', value: metrics.rarity },
    ],
    collection: { family: 'Nightshift 101', name: 'TacticMint' },
    description: `A deterministic TacticMint tactical encounter blueprint for ${state.name}.`,
    external_url: metadataUrl,
    image: artUrl,
    name: `TacticMint: ${state.name}`,
    properties: {
      category: 'image',
      creators: [{ address: 'connected-wallet', share: 100 }],
      files: [{ type: 'image/svg+xml', uri: artUrl }],
    },
    symbol: 'TACTIC',
    tacticmint: {
      code,
      metrics,
      seed: state.seed,
      state,
    },
  }
}
