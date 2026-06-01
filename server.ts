import { Hono } from 'hono'

import { createEncounterSvg } from './src/tacticmint/util/encounter-art'
import { decodeEncounterCode } from './src/tacticmint/util/encounter-code'
import { createEncounterMetadata } from './src/tacticmint/util/encounter-metadata'

declare const Bun: {
  file: (path: string) => { exists: () => Promise<boolean>; size: number; type: string }
  serve: (options: { fetch: (request: Request) => Promise<Response> | Response; port: number }) => unknown
}

export const app = new Hono()
const publicBaseUrl = process.env.PUBLIC_BASE_URL || 'https://tacticmint101.colmena.dev'
const port = Number(process.env.PORT || 3000)

app.get('/api/health', (context) => context.json({ name: 'TacticMint', ok: true }))

app.get('/api/metadata/:code', (context) => {
  const code = context.req.param('code')
  const metadataUrl = `${publicBaseUrl}/api/metadata/${code}`
  const artUrl = `${publicBaseUrl}/api/art/${code}`

  return context.json(createEncounterMetadata({ artUrl, code, metadataUrl, state: decodeEncounterCode(code) }))
})

app.get('/api/art/:code', (context) =>
  context.body(createEncounterSvg(decodeEncounterCode(context.req.param('code'))), 200, {
    'Cache-Control': 'public, max-age=300',
    'Content-Type': 'image/svg+xml; charset=utf-8',
  }),
)

app.get('*', async (context) => {
  const pathname = new URL(context.req.url).pathname
  const requestedPath = pathname === '/' ? '/index.html' : pathname
  const file = Bun.file(`dist${requestedPath}`)

  if (await file.exists()) {
    return new Response(file as unknown as BodyInit, {
      headers: { 'Content-Type': file.type || 'application/octet-stream' },
    })
  }

  return new Response(Bun.file('dist/index.html') as unknown as BodyInit, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  })
})

if (process.env.TACTICMINT_NO_LISTEN !== '1') {
  Bun.serve({ fetch: app.fetch, port })

  console.log(`TacticMint listening on :${port}`)
}
