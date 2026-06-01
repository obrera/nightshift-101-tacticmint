import { CheckCircle2, CircleAlert } from 'lucide-react'

import type { EncounterRuntimeReadiness } from '@/tacticmint/util/tacticmint-types'

import { Badge } from '@/core/ui/badge'

export function TacticMintVerifierPanel({
  artUrl,
  assetAddress,
  code,
  metadataUrl,
  readiness,
  signature,
}: {
  artUrl: string
  assetAddress?: string
  code: string
  metadataUrl: string
  readiness: EncounterRuntimeReadiness
  signature?: string
}) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-semibold text-zinc-100">Verifier</h2>
        <Badge
          className={readiness.canMint ? undefined : 'border-white/20 text-zinc-200'}
          variant={readiness.canMint ? 'default' : 'outline'}
        >
          {readiness.canMint ? 'Runtime ready' : 'Needs attention'}
        </Badge>
      </div>
      <div className="space-y-2">
        {readiness.checks.map((check) => {
          const Icon = check.ok ? CheckCircle2 : CircleAlert

          return (
            <div className="rounded-lg border border-white/10 bg-zinc-950/70 p-3" key={check.label}>
              <div className="flex items-center gap-2 text-xs font-medium">
                <Icon className={check.ok ? 'size-4 text-lime-300' : 'size-4 text-orange-300'} />
                {check.label}
              </div>
              <div className="mt-1 text-[0.68rem] break-all text-zinc-400">{check.value}</div>
            </div>
          )
        })}
      </div>
      <div className="rounded-lg border border-white/10 bg-zinc-950 p-3 text-[0.68rem] text-zinc-400">
        <div className="break-all">Asset code: {code}</div>
        <div className="break-all">Asset address: {assetAddress || 'none minted in this session'}</div>
        <div className="break-all">Metadata URL: {metadataUrl}</div>
        <div className="break-all">Art URL: {artUrl}</div>
        <div className="break-all">Signature: {signature || 'none submitted in this session'}</div>
      </div>
    </div>
  )
}
