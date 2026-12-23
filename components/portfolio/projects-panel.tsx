'use client'

import { useState } from 'react'
import type { Portfolio } from '@/lib/cms'
import { formatMonth } from '@/lib/format'
import { DomainFilter } from './domain-filter'
import { ExternalLink, PanelHeading, Tag } from './primitives'

export function ProjectsPanel({ items }: { items: Portfolio['projects'] }) {
  const [domain, setDomain] = useState('All')
  const domains = [...new Set(items.map((p) => p.domain))]
  const visible = domain === 'All' ? items : items.filter((p) => p.domain === domain)

  return (
    <div className="flex flex-col gap-6">
      <PanelHeading title="Projects" description="Selected work, notebooks and side projects." />
      <DomainFilter domains={domains} value={domain} onChange={setDomain} label="Filter projects by discipline" />
      <ul className="grid gap-3 sm:grid-cols-2" aria-live="polite">
        {visible.map((p) => (
          <li key={p.slug} className="flex flex-col gap-3 rounded-lg border bg-card p-4">
            <div className="flex items-center justify-between gap-3 font-mono text-xs text-muted-foreground">
              <span>{p.domain}</span>
              <span>{formatMonth(p.date)}</span>
            </div>
            <h3 className="font-semibold leading-snug">
              {p.title}
              {p.featured && <span className="sr-only"> (featured)</span>}
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{p.description}</p>
            {p.tags.length > 0 && (
              <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
                {p.tags.map((t) => (
                  <li key={t}>
                    <Tag>{t}</Tag>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-auto flex flex-wrap gap-x-5">
              {p.githubUrl && <ExternalLink href={p.githubUrl}>Code</ExternalLink>}
              {p.kaggleUrl && <ExternalLink href={p.kaggleUrl}>Kaggle</ExternalLink>}
              {p.liveUrl && <ExternalLink href={p.liveUrl}>Live</ExternalLink>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
