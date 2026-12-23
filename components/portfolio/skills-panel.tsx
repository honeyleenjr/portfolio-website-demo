import type { Portfolio } from '@/lib/cms'
import { PanelHeading, Tag } from './primitives'

export function SkillsPanel({ items }: { items: Portfolio['skills'] }) {
  return (
    <div className="flex flex-col gap-6">
      <PanelHeading title="Technical skills" description="Grouped by discipline." />
      <ul className="grid gap-3 sm:grid-cols-2">
        {items.map((group) => (
          <li key={group.slug} className="flex flex-col gap-3 rounded-lg border bg-card p-4">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-semibold">{group.category}</h3>
              <span className="font-mono text-xs text-muted-foreground">{group.items.length}</span>
            </div>
            <ul className="flex flex-wrap gap-1.5">
              {group.items.map((s) => (
                <li key={s}>
                  <Tag>{s}</Tag>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  )
}
