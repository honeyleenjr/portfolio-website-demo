import { createCms } from 'v0-cms'
import config from '@/v0-cms.config'

export const cms = createCms({ config })

const byDateDesc = (a?: string, b?: string) =>
  (b ? new Date(b).getTime() : Infinity) - (a ? new Date(a).getTime() : Infinity)

export async function getPortfolio() {
  const [profiles, experience, education, skills, certifications, projects] = await Promise.all([
    cms.getEntries('profile'),
    cms.getEntries('experience'),
    cms.getEntries('education'),
    cms.getEntries('skills'),
    cms.getEntries('certifications'),
    cms.getEntries('projects'),
  ])

  const published = <T extends { data: { status?: string } }>(list: T[]) =>
    list.filter((e) => e.data.status !== 'draft')

  const profile = profiles[0]?.data
  if (!profile) throw new Error('Add a profile entry in .v0-cms/profile/')

  return {
    profile,
    experience: published(experience)
      .map((e) => ({ slug: e.slug, ...e.data }))
      .sort((a, b) => byDateDesc(a.endDate, b.endDate) || byDateDesc(a.startDate, b.startDate)),
    education: published(education)
      .map((e) => ({ slug: e.slug, ...e.data }))
      .sort((a, b) => byDateDesc(a.endDate, b.endDate)),
    skills: skills.map((e) => ({ slug: e.slug, ...e.data })).sort((a, b) => a.order - b.order),
    certifications: published(certifications)
      .map((e) => ({ slug: e.slug, ...e.data }))
      .sort((a, b) => byDateDesc(a.issued, b.issued)),
    projects: published(projects)
      .map((e) => ({ slug: e.slug, ...e.data }))
      .sort((a, b) => Number(b.featured) - Number(a.featured) || byDateDesc(a.date, b.date)),
  }
}

export type Portfolio = Awaited<ReturnType<typeof getPortfolio>>
