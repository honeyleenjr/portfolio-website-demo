import type { Portfolio } from '@/lib/cms'
import { formatRange } from '@/lib/format'
import { PanelHeading } from './primitives'

export function EducationPanel({ items }: { items: Portfolio['education'] }) {
  return (
    <div className="flex flex-col gap-6">
      <PanelHeading title="Education" />
      <ul className="flex flex-col gap-3">
        {items.map((ed) => (
          <li key={ed.slug} className="flex flex-col gap-3 rounded-lg border bg-card p-4 md:p-5">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
              <div className="flex flex-col gap-1">
                <h3 className="font-semibold leading-snug">{ed.degree}</h3>
                <p className="text-sm text-foreground/80">
                  {ed.institution}
                  {ed.location && <span className="text-muted-foreground"> · {ed.location}</span>}
                </p>
              </div>
              <p className="shrink-0 font-mono text-xs text-muted-foreground">
                {formatRange(ed.startDate, ed.endDate)}
              </p>
            </div>
            {ed.details && <p className="text-sm leading-relaxed text-muted-foreground">{ed.details}</p>}
            {ed.highlights.length > 0 && (
              <ul className="flex flex-col gap-1.5">
                {ed.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-sm leading-relaxed">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    {h}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
