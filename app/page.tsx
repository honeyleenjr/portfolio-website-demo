import { getPortfolio } from '@/lib/cms'
import { CertificationsPanel } from '@/components/portfolio/certifications-panel'
import { EducationPanel } from '@/components/portfolio/education-panel'
import { ExperiencePanel } from '@/components/portfolio/experience-panel'
import { OverviewPanel } from '@/components/portfolio/overview-panel'
import { ProfileCard } from '@/components/portfolio/profile-card'
import { ProjectsPanel } from '@/components/portfolio/projects-panel'
import { SectionTabs } from '@/components/portfolio/section-tabs'
import { SkillsPanel } from '@/components/portfolio/skills-panel'

export default async function Home() {
  const data = await getPortfolio()

  const sections = [
    { id: 'overview', label: 'Overview', content: <OverviewPanel data={data} /> },
    {
      id: 'experience',
      label: 'Experience',
      count: data.experience.length,
      content: <ExperiencePanel items={data.experience} />,
    },
    { id: 'education', label: 'Education', count: data.education.length, content: <EducationPanel items={data.education} /> },
    {
      id: 'skills',
      label: 'Skills',
      count: data.skills.reduce((n, g) => n + g.items.length, 0),
      content: <SkillsPanel items={data.skills} />,
    },
    {
      id: 'certifications',
      label: 'Certifications',
      count: data.certifications.length,
      content: <CertificationsPanel items={data.certifications} />,
    },
    { id: 'projects', label: 'Projects', count: data.projects.length, content: <ProjectsPanel items={data.projects} /> },
  ]

  return (
    <div className="mx-auto flex min-h-dvh max-w-6xl flex-col px-5 md:px-8">
      <div className="flex flex-1 flex-col gap-8 py-8 md:grid md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:gap-12 md:py-14">
        <aside className="md:sticky md:top-14 md:self-start">
          <ProfileCard profile={data.profile} />
        </aside>
        <main className="min-w-0 pb-12">
          <SectionTabs sections={sections} />
        </main>
      </div>
      <footer className="flex flex-col gap-1 border-t py-6 font-mono text-xs text-muted-foreground sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {data.profile.name}
        </p>
        <p>Always the latest version — updated continuously.</p>
      </footer>
    </div>
  )
}
