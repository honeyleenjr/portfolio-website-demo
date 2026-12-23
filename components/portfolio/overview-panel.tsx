import { ArrowRight } from 'lucide-react'
import type { Portfolio } from '@/lib/cms'
import { isExpired } from '@/lib/format'
import { Tag } from './primitives'

export function OverviewPanel({ data }: { data: Portfolio }) {
  const { profile, experience, education, certifications, projects } = data
  const current = experience[0]
  const firstStart = experience.at(-1)?.startDate
  const years = firstStart
    ? Math.floor((Date.now() - new Date(firstStart).getTime()) / (365.25 * 24 * 3600 * 1000))
    : 0
  const activeCerts = certifications.filter((c) => !isExpired(c.expires)).length
  const featured = projects.filter((p) => p.featured).slice(0, 2)

  const facts = [
    current && { label: 'Current', value: `${current.role}, ${current.company}`, href: '#experience' },
    years > 0 && { label: 'Experience', value: `${years}+ years across ${experience.length} roles`, href: '#experience' },
    education[0] && { label: 'Education', value: `${education[0].degree}, ${education[0].institution}`, href: '#education' },
    certifications.length > 0 && {
      label: 'Credentials',
      value: `${activeCerts} active of ${certifications.length} certifications`,
      href: '#certifications',
    },
  ].filter(Boolean) as { label: string; value: string; href: string }[]

  return (
    <div className="flex flex-col gap-8">
      <section aria-labelledby="about-heading" className="flex flex-col gap-4">
        <h2 id="about-heading" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          About
        </h2>
        <p className="text-pretty text-base leading-relaxed md:text-lg">{profile.summary}</p>
        <ul className="flex flex-wrap gap-2" aria-label="Focus areas">
          {profile.focusAreas.map((area) => (
            <li key={area}>
              <Tag className="border-primary/20 bg-accent text-accent-foreground">{area}</Tag>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="glance-heading" className="flex flex-col gap-3">
        <h2 id="glance-heading" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          At a glance
        </h2>
        <ul className="divide-y rounded-lg border bg-card">
          {facts.map((f) => (
            <li key={f.label}>
              <a
                href={f.href}
                className="group flex min-h-14 flex-col justify-center gap-0.5 px-4 py-3 transition-colors hover:bg-accent/60 sm:flex-row sm:items-center sm:gap-6"
              >
                <span className="w-28 shrink-0 font-mono text-xs text-muted-foreground">{f.label}</span>
                <span className="flex flex-1 items-center justify-between gap-3 text-sm font-medium leading-relaxed">
                  {f.value}
                  <ArrowRight
                    className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {featured.length > 0 && (
        <section aria-labelledby="featured-heading" className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 id="featured-heading" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Featured work
            </h2>
            <a href="#projects" className="inline-flex min-h-11 items-center text-sm font-medium text-primary">
              All projects
            </a>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {featured.map((p) => (
              <li key={p.slug} className="flex flex-col gap-2 rounded-lg border bg-card p-4">
                <p className="font-mono text-xs text-muted-foreground">{p.domain}</p>
                <h3 className="font-semibold leading-snug">{p.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{p.description}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
