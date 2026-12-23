'use client'

import { useState } from 'react'
import type { Portfolio } from '@/lib/cms'
import { formatMonth, isExpired } from '@/lib/format'
import { cn } from '@/lib/utils'
import { DomainFilter } from './domain-filter'
import { ExternalLink, PanelHeading } from './primitives'

export function CertificationsPanel({ items }: { items: Portfolio['certifications'] }) {
  const [domain, setDomain] = useState('All')
  const domains = [...new Set(items.map((c) => c.domain))]
  const visible = domain === 'All' ? items : items.filter((c) => c.domain === domain)

  return (
    <div className="flex flex-col gap-6">
      <PanelHeading title="Certifications" description="Filter by discipline. Verified credentials link to the issuer." />
      <DomainFilter domains={domains} value={domain} onChange={setDomain} label="Filter certifications by discipline" />
      <ul className="flex flex-col divide-y rounded-lg border bg-card" aria-live="polite">
        {visible.map((c) => {
          const expired = isExpired(c.expires)
          return (
            <li key={c.slug} className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
              <div className="flex flex-col gap-1">
                <h3 className="font-semibold leading-snug">{c.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {c.issuer} · <span className="font-mono text-xs">{c.domain}</span>
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1">
                <p className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                  <span
                    aria-hidden="true"
                    className={cn('size-2 rounded-full', expired ? 'bg-muted-foreground/40' : 'bg-signal')}
                  />
                  {expired ? `Expired ${formatMonth(c.expires)}` : `Issued ${formatMonth(c.issued)}`}
                </p>
                {c.credentialUrl && <ExternalLink href={c.credentialUrl}>Verify</ExternalLink>}
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
