import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

const status = z.enum(['draft', 'published']).default('published')
const onResume = z
  .boolean()
  .default(true)
  .describe('Include this item on the printable one-page résumé')

export default defineConfig({
  collections: {
    profile: defineCollection({
      label: 'Profile',
      body: false,
      titleField: 'name',
      schema: z.object({
        name: z.string().min(1),
        headline: z.string().min(1),
        location: z.string().optional(),
        availability: z.string().optional(),
        summary: fields.textarea(),
        focusAreas: fields.tags(),
        email: fields.email().optional(),
        phone: z.string().optional(),
        github: fields.url().optional(),
        linkedin: fields.url().optional(),
        kaggle: fields.url().optional(),
        website: fields.url().optional(),
        photo: fields.image().optional(),
        resumePdf: z
          .string()
          .optional()
          .describe(
            'Optional path or URL to a PDF résumé (e.g. /resume.pdf in /public). If empty, the résumé is generated from your content.',
          ),
      }),
    }),
    experience: defineCollection({
      label: 'Experience',
      body: false,
      titleField: 'role',
      schema: z.object({
        role: z.string().min(1),
        company: z.string().min(1),
        location: z.string().optional(),
        employmentType: z
          .enum(['Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance', 'Volunteer'])
          .default('Full-time'),
        startDate: fields.date(),
        endDate: fields.date().optional(),
        summary: fields.textarea().optional(),
        highlights: z.array(z.string()).default([]),
        tags: fields.tags(),
        onResume,
        status,
      }),
    }),
    education: defineCollection({
      label: 'Education',
      body: false,
      titleField: 'degree',
      schema: z.object({
        degree: z.string().min(1),
        institution: z.string().min(1),
        location: z.string().optional(),
        startDate: fields.date(),
        endDate: fields.date().optional(),
        details: fields.textarea().optional(),
        highlights: z.array(z.string()).default([]),
        onResume,
        status,
      }),
    }),
    skills: defineCollection({
      label: 'Skills',
      body: false,
      titleField: 'category',
      schema: z.object({
        category: z.string().min(1),
        order: z.number().default(0),
        items: fields.tags(),
        onResume,
      }),
    }),
    certifications: defineCollection({
      label: 'Certifications',
      body: false,
      titleField: 'name',
      schema: z.object({
        name: z.string().min(1),
        issuer: z.string().min(1),
        domain: z
          .enum(['Infrastructure', 'Support', 'Security', 'AI & Data', 'Engineering', 'Cloud'])
          .default('Infrastructure'),
        issued: fields.date(),
        expires: fields.date().optional(),
        credentialId: z.string().optional(),
        credentialUrl: fields.url().optional(),
        onResume,
        status,
      }),
    }),
    projects: defineCollection({
      label: 'Projects',
      titleField: 'title',
      schema: z.object({
        title: z.string().min(1),
        description: fields.textarea(),
        domain: z
          .enum(['Infrastructure', 'Support', 'Security', 'AI & Data', 'Engineering', 'Cloud'])
          .default('Engineering'),
        date: fields.date(),
        tags: fields.tags(),
        githubUrl: fields.url().optional(),
        liveUrl: fields.url().optional(),
        kaggleUrl: fields.url().optional(),
        featured: z.boolean().default(false),
        onResume: z.boolean().default(false),
        status,
      }),
    }),
  },
})
