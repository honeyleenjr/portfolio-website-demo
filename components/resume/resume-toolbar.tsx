'use client'

import { useEffect, useSyncExternalStore } from 'react'
import { ArrowLeft, Printer } from 'lucide-react'

const subscribe = () => () => {}

export function ResumeToolbar({ autoPrint }: { autoPrint: boolean }) {
  useEffect(() => {
    if (!autoPrint) return
    const t = setTimeout(() => window.print(), 400)
    return () => clearTimeout(t)
  }, [autoPrint])

  return (
    <div className="sticky top-0 z-10 border-b bg-background/90 backdrop-blur print:hidden">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-5 py-2">
        <a
          href="/"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Full portfolio
        </a>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          <Printer className="size-4" aria-hidden="true" />
          Save as PDF
        </button>
      </div>
    </div>
  )
}

export function PortfolioUrl() {
  const origin = useSyncExternalStore(
    subscribe,
    () => window.location.host,
    () => '',
  )
  if (!origin) return null
  return <span className="font-mono">{origin}</span>
}
