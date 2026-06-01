import { encodeEncounterState } from '../src/tacticmint/util/encounter-code'
import { initialEncounterState } from '../src/tacticmint/util/encounter-state'

interface SmokeMetadata {
  name?: string
}

process.env.TACTICMINT_NO_LISTEN = '1'
process.env.PUBLIC_BASE_URL = 'http://127.0.0.1:3101'

const { app } = await import('../server')
const code = encodeEncounterState(initialEncounterState)
const baseUrl = process.env.PUBLIC_BASE_URL

const [health, metadata, art, html] = await Promise.all([
  app.request(`${baseUrl}/api/health`),
  app.request(`${baseUrl}/api/metadata/${code}`),
  app.request(`${baseUrl}/api/art/${code}`),
  app.request(`${baseUrl}/`),
])

if (!health.ok || !metadata.ok || !art.ok || !html.ok) {
  throw new Error('Smoke route status check failed')
}

const metadataJson = (await metadata.json()) as SmokeMetadata
const artText = await art.text()
const htmlText = await html.text()

if (metadataJson.name !== `TacticMint: ${initialEncounterState.name}`) {
  throw new Error('Metadata payload did not include the expected name')
}
if (!artText.includes('<svg') || !art.headers.get('content-type')?.includes('image/svg+xml')) {
  throw new Error('Art route did not return SVG')
}
if (!htmlText.includes('<div id="root">')) {
  throw new Error('Static app route did not return built index.html')
}

console.log('Smoke checks passed')
