import { Code2, ExternalLink, Image } from 'lucide-react'

import { Button } from '@/core/ui/button'

export function TacticMintPreviewPanel({
  artUrl,
  metadata,
  metadataUrl,
  svg,
}: {
  artUrl: string
  metadata: unknown
  metadataUrl: string
  svg: string
}) {
  return (
    <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-100">
            <Image className="size-4" />
            SVG Map Art
          </span>
          <Button
            className="border-white/20 text-zinc-100"
            render={<a href={artUrl} rel="noreferrer" target="_blank" />}
            size="sm"
            variant="outline"
          >
            <ExternalLink />
            Open
          </Button>
        </div>
        <div
          className="overflow-hidden rounded-lg border border-white/10 bg-zinc-950"
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      </div>
      <div className="min-w-0 space-y-2">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-100">
            <Code2 className="size-4" />
            First-party Metadata
          </span>
          <Button
            className="border-white/20 text-zinc-100"
            render={<a href={metadataUrl} rel="noreferrer" target="_blank" />}
            size="sm"
            variant="outline"
          >
            <ExternalLink />
            Open
          </Button>
        </div>
        <pre className="max-h-[420px] overflow-auto rounded-lg border border-white/10 bg-zinc-950 p-3 text-[0.68rem] leading-relaxed text-zinc-300">
          {JSON.stringify(metadata, null, 2)}
        </pre>
      </div>
    </div>
  )
}
