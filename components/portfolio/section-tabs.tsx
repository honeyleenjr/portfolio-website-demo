'use client'

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

export type Section = {
  id: string
  label: string
  count?: number
  content: ReactNode
}

export function SectionTabs({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState(sections[0].id)
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const panelTop = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.slice(1)
      if (sections.some((s) => s.id === id)) setActive(id)
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [sections])

  useEffect(() => {
    tabRefs.current[active]?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' })
  }, [active])

  const select = (id: string, focus = false) => {
    setActive(id)
    history.replaceState(null, '', id === sections[0].id ? window.location.pathname : `#${id}`)
    if (focus) tabRefs.current[id]?.focus()
    const top = panelTop.current?.getBoundingClientRect().top ?? 0
    if (top < 0) panelTop.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const index = sections.findIndex((s) => s.id === active)
    const next =
      e.key === 'ArrowRight' || e.key === 'ArrowDown'
        ? (index + 1) % sections.length
        : e.key === 'ArrowLeft' || e.key === 'ArrowUp'
          ? (index - 1 + sections.length) % sections.length
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? sections.length - 1
              : -1
    if (next < 0) return
    e.preventDefault()
    select(sections[next].id, true)
  }

  return (
    <div className="flex flex-col gap-6">
      <div ref={panelTop} className="scroll-mt-0" />
      <div className="sticky top-0 z-10 -mx-5 border-b bg-background/90 px-5 backdrop-blur md:-mx-0 md:rounded-lg md:border md:bg-card/90 md:px-1.5 md:py-1.5">
        <div
          role="tablist"
          aria-label="Résumé sections"
          aria-orientation="horizontal"
          onKeyDown={onKeyDown}
          className="flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {sections.map((s) => {
            const selected = s.id === active
            return (
              <button
                key={s.id}
                ref={(el) => {
                  tabRefs.current[s.id] = el
                }}
                id={`tab-${s.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`panel-${s.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(s.id)}
                className={cn(
                  'relative flex min-h-11 shrink-0 items-center gap-2 px-3 text-sm font-medium transition-colors md:rounded-md',
                  selected
                    ? 'text-foreground md:bg-primary md:text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground md:hover:bg-muted',
                )}
              >
                {s.label}
                {typeof s.count === 'number' && (
                  <span
                    className={cn(
                      'font-mono text-xs',
                      selected ? 'text-primary md:text-primary-foreground/80' : 'text-muted-foreground/80',
                    )}
                  >
                    {s.count}
                  </span>
                )}
                {selected && (
                  <span aria-hidden="true" className="absolute inset-x-3 bottom-0 h-0.5 bg-primary md:hidden" />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {sections.map((s) => (
        <div
          key={s.id}
          id={`panel-${s.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${s.id}`}
          hidden={s.id !== active}
          tabIndex={0}
          className="animate-in fade-in-0 slide-in-from-bottom-1 duration-300 focus-visible:outline-none"
        >
          {s.content}
        </div>
      ))}
    </div>
  )
}
