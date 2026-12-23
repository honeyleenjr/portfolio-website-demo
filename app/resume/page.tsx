import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { getPortfolio } from '@/lib/cms'
import { formatMonth, formatRange, isExpired } from '@/lib/format'
import { PortfolioUrl, ResumeToolbar } from '@/components/resume/resume-toolbar'

export const metadata: Metadata = { title: 'Résumé' }

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3 break-inside-avoid-page">
      <h2 className="border-b pb-1 font-mono text-xs font-medium uppercase tracking-widest text-primary">{title}</h2>
      {children}
    </section>
  )
}

export default async function ResumePage({ searchParams }: { searchParams: Promise<{ print?: string }> }) {
  const { print } = await searchParams
  const { profile, experience, education, skills, certifications, projects } = await getPortfolio()

  const jobs = experience.filter((e) => e.onResume)
  const degrees = education.filter((e) => e.onResume)
  const skillGroups = skills.filter((s) => s.onResume)
  const certs = certifications.filter((c) => c.onResume && !isExpired(c.expires))
  const selected = projects.filter((p) => p.onResume)

  const contact = [
    profile.location,
    profile.email,
    profile.phone,
    profile.linkedin && profile.linkedin.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''),
    profile.github && profile.github.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''),
    profile.kaggle && profile.kaggle.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''),
  ].filter(Boolean)

  return (
    <div className="min-h-dvh bg-background print:bg-transparent">
      <ResumeToolbar autoPrint={print === '1'} />
      <main className="mx-auto my-6 flex max-w-3xl flex-col gap-6 bg-card px-6 py-8 text-sm leading-relaxed shadow-sm md:my-10 md:px-12 md:py-12 print:my-0 print:max-w-none print:p-0 print:shadow-none">
        <header className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight">{profile.name}</h1>
          <p className="text-base text-foreground/80">{profile.headline}</p>
          <p className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground">
            {contact.map((c, i) => (
              <span key={c}>
                {c}
                {i < contact.length - 1 && <span aria-hidden="true"> ·</span>}
              </span>
            ))}
          </p>
        </header>

        <Section title="Summary">
          <p className="text-pretty">{profile.summary}</p>
        </Section>

        {jobs.length > 0 && (
          <Section title="Experience">
            <div className="flex flex-col gap-4">
              {jobs.map((job) => (
                <article key={job.slug} className="flex flex-col gap-1 break-inside-avoid">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-4 print:flex-row print:items-baseline print:justify-between">
                    <h3 className="font-semibold">
                      {job.role} · <span className="font-normal">{job.company}</span>
                    </h3>
                    <p className="shrink-0 font-mono text-xs text-muted-foreground">
                      {formatRange(job.startDate, job.endDate)}
                    </p>
                  </div>
                  <ul className="flex list-disc flex-col gap-0.5 pl-5 marker:text-primary">
                    {job.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </Section>
        )}

        {selected.length > 0 && (
          <Section title="Selected projects">
            <ul className="flex flex-col gap-2">
              {selected.map((p) => (
                <li key={p.slug} className="break-inside-avoid">
                  <span className="font-semibold">{p.title}</span>
                  <span className="text-muted-foreground"> — {p.description}</span>
                </li>
              ))}
            </ul>
          </Section>
        )}

        {degrees.length > 0 && (
          <Section title="Education">
            <ul className="flex flex-col gap-2">
              {degrees.map((ed) => (
                <li
                  key={ed.slug}
                  className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-4 print:flex-row print:justify-between"
                >
                  <span>
                    <span className="font-semibold">{ed.degree}</span> · {ed.institution}
                  </span>
                  <span className="shrink-0 font-mono text-xs text-muted-foreground">{formatMonth(ed.endDate)}</span>
                </li>
              ))}
            </ul>
          </Section>
        )}

        {skillGroups.length > 0 && (
          <Section title="Skills">
            <dl className="flex flex-col gap-1">
              {skillGroups.map((g) => (
                <div key={g.slug} className="flex flex-col sm:flex-row sm:gap-3 print:flex-row print:gap-3">
                  <dt className="w-44 shrink-0 font-semibold">{g.category}</dt>
                  <dd className="text-foreground/80">{g.items.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </Section>
        )}

        {certs.length > 0 && (
          <Section title="Certifications">
            <ul className="flex flex-col gap-1">
              {certs.map((c) => (
                <li key={c.slug} className="flex justify-between gap-4">
                  <span>
                    <span className="font-semibold">{c.name}</span> · {c.issuer}
                  </span>
                  <span className="shrink-0 font-mono text-xs text-muted-foreground">{formatMonth(c.issued)}</span>
                </li>
              ))}
            </ul>
          </Section>
        )}

        <footer className="border-t pt-3 text-xs text-muted-foreground">
          More projects, certifications and details: <PortfolioUrl />
        </footer>
      </main>
    </div>
  )
}
