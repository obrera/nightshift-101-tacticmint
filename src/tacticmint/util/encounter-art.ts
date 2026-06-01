import type { EncounterCellKind, EncounterState } from './tacticmint-types'

import { simulateEncounter } from './encounter-scoring'
import { boardSize, cellGlyphs, getCellAt } from './encounter-state'

const colors: Record<EncounterCellKind, string> = {
  boss: '#f43f5e',
  hazard: '#f97316',
  objective: '#38bdf8',
  spawn: '#a3e635',
  terrain: '#94a3b8',
}

export function createEncounterSvg(state: EncounterState) {
  const size = 700
  const pad = 42
  const cell = (size - pad * 2) / boardSize
  const metrics = simulateEncounter(state)
  const cells = Array.from({ length: boardSize * boardSize }, (_, index) => ({
    x: index % boardSize,
    y: Math.floor(index / boardSize),
  }))

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" role="img" aria-label="${escapeXml(
    state.name,
  )} encounter map">
  <rect width="${size}" height="${size}" fill="#09090b"/>
  <rect x="0" y="0" width="${size}" height="${size}" fill="#111827"/>
  <text x="${pad}" y="28" fill="#f8fafc" font-family="monospace" font-size="18" font-weight="700">${escapeXml(
    state.name,
  )}</text>
  <text x="${size - pad}" y="28" text-anchor="end" fill="#a3e635" font-family="monospace" font-size="12">Threat ${
    metrics.threat
  } / ${metrics.rarity}</text>
  ${cells
    .map(({ x, y }) => {
      const placed = getCellAt(state.cells, x, y)
      const px = pad + x * cell
      const py = pad + y * cell
      const fill = placed ? colors[placed.kind] : '#18181b'
      const opacity = placed ? '0.86' : '0.72'
      const label = placed ? cellGlyphs[placed.kind] : ''

      return `<g>
        <rect x="${px}" y="${py}" width="${cell - 5}" height="${cell - 5}" rx="6" fill="${fill}" opacity="${opacity}" stroke="#3f3f46"/>
        <text x="${px + cell / 2 - 2}" y="${py + cell / 2 + 8}" text-anchor="middle" fill="#020617" font-family="monospace" font-size="26" font-weight="800">${label}</text>
      </g>`
    })
    .join('')}
  <text x="${pad}" y="${size - 18}" fill="#94a3b8" font-family="monospace" font-size="12">Seed ${escapeXml(
    state.seed,
  )} | Waves ${state.modifiers.waveCount} | Readiness ${metrics.readiness}</text>
</svg>`
}

function escapeXml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
}
