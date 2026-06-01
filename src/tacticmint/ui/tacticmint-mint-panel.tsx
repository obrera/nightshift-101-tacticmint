import { Coins, Loader2 } from 'lucide-react'

import type { EncounterRuntimeReadiness } from '@/tacticmint/util/tacticmint-types'

import { Button } from '@/core/ui/button'

export function TacticMintMintPanel({
  connected,
  isMinting,
  onMint,
  readiness,
}: {
  connected: boolean
  isMinting: boolean
  onMint?: () => void
  readiness: EncounterRuntimeReadiness
}) {
  return (
    <div className="rounded-lg border border-lime-300/20 bg-lime-300/10 p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-sm font-semibold">Wallet-signed MPL Core Mint</h2>
          <p className="mt-1 text-xs text-zinc-400">
            Uses the connected wallet as payer/owner and routes metadata to the local first-party API.
          </p>
        </div>
        <Button disabled={!connected || !readiness.canMint || isMinting} onClick={onMint} size="lg" type="button">
          {isMinting ? <Loader2 className="animate-spin" /> : <Coins />}
          {connected ? 'Mint Blueprint' : 'Connect Wallet'}
        </Button>
      </div>
      {!readiness.canMint ? (
        <p className="mt-3 text-xs text-orange-200">
          Minting stays disabled until the map has a boss, spawn, objective, metadata route, and connected signer.
        </p>
      ) : null}
    </div>
  )
}
