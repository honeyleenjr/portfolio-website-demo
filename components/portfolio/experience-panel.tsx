import { ChevronDown } from 'lucide-react'
import type { Portfolio } from '@/lib/cms'
import { formatDuration, formatRange } from '@/lib/format'
import { PanelHeading, Tag } from './primitives'

export function ExperiencePanel({ items }: { items: Portfolio['experience'] }) {
  return (
    <div className="flex flex-col gap-6">
      <PanelHeading title="Experience" description="Tap a role to see responsibilities, results and tools." />
      <ol className="relative flex flex-col gap-3 border-l pl-5 md:pl-6">
        {items.map((job, i) => (
          <li key={job.slug} className="relative">
            <span
              aria-hidden="true"
              className={
                !job.endDate
                  ? 'absolute top-5 -left-[1.6rem] size-2.5 rounded-full bg-signal ring-4 ring-background md:-left-[1.85rem]'
                  : 'absolute top-5 -left-[1.6rem] size-2.5 rounded-full border-2 border-primary bg-background ring-4 ring-background md:-left-[1.85rem]'
              }
            />
            <details open={i === 0} className="group rounded-lg border bg-card open:shadow-sm">
              <summary className="flex min-h-11 cursor-pointer list-none items-start justify-between gap-4 p-4 [&::-webkit-details-marker]:hidden">
                <div className="flex flex-col gap-1">
                  <h3 className="font-semibold leading-snug">{job.role}</h3>
                  <p className="text-sm text-foreground/80">
                    {job.company}
                    {job.location && <span className="text-muted-foreground"> · {job.location}</span>}
                  </p>
                  <p className="font-mono text-xs text-muted-foreground">
                    {formatRange(job.startDate, job.endDate)} · {formatDuration(job.startDate, job.endDate)} ·{' '}
                    {job.employmentType}
                  </p>
                </div>
                <ChevronDown
                  className="mt-1 size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="flex flex-col gap-4 border-t px-4 py-4">
                {job.summary && <p className="text-sm leading-relaxed">{job.summary}</p>}
                {job.highlights.length > 0 && (
                  <ul className="flex flex-col gap-2">
                    {job.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-sm leading-relaxed">
                        <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                        {h}
                      </li>
                    ))}
                  </ul>
                )}
                {job.tags.length > 0 && (
                  <ul className="flex flex-wrap gap-1.5" aria-label="Tools and technologies">
                    {job.tags.map((t) => (
                      <li key={t}>
                        <Tag>{t}</Tag>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </details>
          </li>
        ))}
      </ol>
    </div>
  )
}
