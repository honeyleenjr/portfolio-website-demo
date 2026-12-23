import { ArrowUpRight, Download, FileText, Mail, MapPin } from 'lucide-react'
import type { Portfolio } from '@/lib/cms'

type Profile = Portfolio['profile']

export function ProfileCard({ profile }: { profile: Profile }) {
  const initials = profile.name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')

  const links = [
    { label: 'GitHub', href: profile.github },
    { label: 'LinkedIn', href: profile.linkedin },
    { label: 'Kaggle', href: profile.kaggle },
    { label: 'Website', href: profile.website },
  ].filter((l): l is { label: string; href: string } => Boolean(l.href))

  const downloadHref = profile.resumePdf || '/resume?print=1'

  return (
    <header className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        {profile.photo ? (
          <img
            src={profile.photo || '/placeholder.svg'}
            alt={`Portrait of ${profile.name}`}
            className="size-16 rounded-lg object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex size-16 items-center justify-center rounded-lg bg-primary font-mono text-xl font-medium text-primary-foreground"
          >
            {initials}
          </div>
        )}
        {profile.availability && (
          <p className="flex items-center gap-2 font-mono text-xs leading-relaxed text-muted-foreground">
            <span className="relative flex size-2 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-signal opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-signal" />
            </span>
            {profile.availability}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3">
        <h1 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">{profile.name}</h1>
        <p className="text-pretty text-lg leading-relaxed text-foreground/80">{profile.headline}</p>
        {profile.location && (
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="size-4" aria-hidden="true" />
            {profile.location}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2">
        <a
          href="/resume"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <FileText className="size-4" aria-hidden="true" />
          View résumé
        </a>
        <a
          href={downloadHref}
          {...(profile.resumePdf ? { download: '' } : {})}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border bg-card px-4 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <Download className="size-4" aria-hidden="true" />
          Download PDF
        </a>
      </div>

      <nav aria-label="Profiles and contact">
        <ul className="flex flex-col divide-y rounded-lg border bg-card">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-11 items-center justify-between px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <span className="font-medium">{link.label}</span>
                <ArrowUpRight
                  className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-foreground"
                  aria-hidden="true"
                />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
          {profile.email && (
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="flex min-h-11 items-center justify-between gap-3 px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <span className="font-medium">Email</span>
                <span className="flex min-w-0 items-center gap-2 text-muted-foreground">
                  <span className="truncate font-mono text-xs">{profile.email}</span>
                  <Mail className="size-4 shrink-0" aria-hidden="true" />
                </span>
              </a>
            </li>
          )}
        </ul>
      </nav>
    </header>
  )
}
