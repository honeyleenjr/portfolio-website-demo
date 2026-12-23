'use client'

import { cn } from '@/lib/utils'

export function DomainFilter({
  domains,
  value,
  onChange,
  label,
}: {
  domains: string[]
  value: string
  onChange: (value: string) => void
  label: string
}) {
  const options = ['All', ...domains]
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((d) => {
        const selected = d === value
        return (
          <button
            key={d}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(d)}
            className={cn(
              'min-h-11 rounded-full border px-4 text-sm transition-colors',
              selected
                ? 'border-primary bg-primary text-primary-foreground'
                : 'bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground',
            )}
          >
            {d}
          </button>
        )
      })}
    </div>
  )
}
