import { type UiWalletAccount, useWalletUi } from '@wallet-ui/react'
import { useMemo, useState } from 'react'
import { toast } from 'sonner'

import type { EncounterState } from '@/tacticmint/util/tacticmint-types'

import { Card, CardContent, CardHeader, CardTitle } from '@/core/ui/card'
import { useSolanaClient } from '@/solana/data-access/use-solana-client'
import { useTacticMintMint } from '@/tacticmint/data-access/use-tacticmint-mint'
import { TacticMintControls } from '@/tacticmint/ui/tacticmint-controls'
import { TacticMintMapBoard } from '@/tacticmint/ui/tacticmint-map-board'
import { TacticMintMetricsPanel } from '@/tacticmint/ui/tacticmint-metrics-panel'
import { TacticMintMintPanel } from '@/tacticmint/ui/tacticmint-mint-panel'
import { TacticMintPreviewPanel } from '@/tacticmint/ui/tacticmint-preview-panel'
import { TacticMintVerifierPanel } from '@/tacticmint/ui/tacticmint-verifier-panel'
import { createEncounterSvg } from '@/tacticmint/util/encounter-art'
import { encodeEncounterState } from '@/tacticmint/util/encounter-code'
import { createEncounterMetadata } from '@/tacticmint/util/encounter-metadata'
import { getRuntimeReadiness, simulateEncounter } from '@/tacticmint/util/encounter-scoring'
import { initialEncounterState, placeEncounterCell } from '@/tacticmint/util/encounter-state'

export function TacticMintFeature() {
  const { account, connected } = useWalletUi()
  const [assetAddress, setAssetAddress] = useState<string>()
  const [signature, setSignature] = useState<string>()
  const [state, setState] = useState<EncounterState>(initialEncounterState)
  const baseUrl = getBaseUrl()
  const code = useMemo(() => encodeEncounterState(state), [state])
  const metadataUrl = `${baseUrl}/api/metadata/${code}`
  const artUrl = `${baseUrl}/api/art/${code}`
  const metrics = useMemo(() => simulateEncounter(state), [state])
  const metadata = useMemo(
    () => createEncounterMetadata({ artUrl, code, metadataUrl, state }),
    [artUrl, code, metadataUrl, state],
  )
  const svg = useMemo(() => createEncounterSvg(state), [state])
  const readiness = useMemo(
    () => getRuntimeReadiness({ baseUrl, connected, metadataUrl, state }),
    [baseUrl, connected, metadataUrl, state],
  )

  return (
    <div className="min-h-full bg-zinc-950 text-zinc-50">
      <section className="mx-auto grid w-full max-w-7xl gap-5 px-4 py-5 xl:grid-cols-[360px_1fr_330px]">
        <Card className="border-white/10 bg-zinc-900/70 text-zinc-100">
          <CardHeader>
            <CardTitle className="text-zinc-50">TacticMint</CardTitle>
            <p className="text-xs text-zinc-400">Forge a tactical Solana encounter blueprint.</p>
          </CardHeader>
          <CardContent>
            <TacticMintControls onChange={setState} state={state} />
          </CardContent>
        </Card>

        <div className="space-y-5">
          <TacticMintMapBoard
            onPlaceCell={(x, y) => setState((current) => placeEncounterCell(current, x, y))}
            state={state}
          />
          <TacticMintMetricsPanel metrics={metrics} />
          <Card className="border-white/10 bg-zinc-900/70 text-zinc-100">
            <CardContent>
              <TacticMintPreviewPanel artUrl={artUrl} metadata={metadata} metadataUrl={metadataUrl} svg={svg} />
            </CardContent>
          </Card>
        </div>

        <aside className="space-y-5">
          {account ? (
            <ConnectedMintAction
              account={account}
              artUrl={artUrl}
              code={code}
              metadataUrl={metadataUrl}
              name={state.name}
              onMinted={({ assetAddress, signature }) => {
                setAssetAddress(assetAddress)
                setSignature(signature)
              }}
              readiness={readiness}
            />
          ) : (
            <TacticMintMintPanel connected={false} isMinting={false} readiness={readiness} />
          )}
          <Card className="border-white/10 bg-zinc-900/70 text-zinc-100">
            <CardContent>
              <TacticMintVerifierPanel
                artUrl={artUrl}
                assetAddress={assetAddress}
                code={code}
                metadataUrl={metadataUrl}
                readiness={readiness}
                signature={signature}
              />
            </CardContent>
          </Card>
        </aside>
      </section>
    </div>
  )
}

function ConnectedMintAction({
  account,
  artUrl,
  code,
  metadataUrl,
  name,
  onMinted,
  readiness,
}: {
  account: UiWalletAccount
  artUrl: string
  code: string
  metadataUrl: string
  name: string
  onMinted: (receipt: { assetAddress: string; signature: string }) => void
  readiness: ReturnType<typeof getRuntimeReadiness>
}) {
  const client = useSolanaClient()
  const { isMinting, mint } = useTacticMintMint({ account, client })

  return (
    <TacticMintMintPanel
      connected
      isMinting={isMinting}
      onMint={async () => {
        try {
          const receipt = await mint({ artUrl, code, metadataUrl, name })

          onMinted(receipt)
          toast.success('MPL Core asset submitted', { description: receipt.signature })
        } catch (error) {
          toast.error('Mint path stopped', {
            description: error instanceof Error ? error.message : 'Unknown mint error',
          })
        }
      }}
      readiness={readiness}
    />
  )
}

function getBaseUrl() {
  return (import.meta.env.PUBLIC_BASE_URL as string | undefined) || window.location.origin
}

export { TacticMintFeature as Component }
