import { defineCollection, z } from 'astro:content';
import { aboutSections, projectSections, resumeSections } from './sections';

const copy = z.string().min(1);
const ordered = { title: copy, order: z.number().int().nonnegative() };
const image = z.object({
  path: copy,
  alt: copy,
  width: z.number().int().positive(),
  height: z.number().int().positive(),
}).strict();
const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Use YYYY-MM.');
const steps = z.array(z.object({ title: copy, text: copy }).strict()).min(2).max(5);
const facts = z.array(z.object({ value: copy, label: copy }).strict()).min(1).max(4);
const sectionOrder = <T extends readonly [string, ...string[]]>(ids: T) =>
  z.array(z.enum(ids)).refine((sections) => new Set(sections).size === sections.length, 'Section IDs must be unique.');

const text = defineCollection({
  type: 'content',
  schema: z.discriminatedUnion('category', [
    z.object({
      category: z.literal('site'), fullName: copy, shortName: copy,
      email: z.string().email(), portraitAlt: copy,
      intro: z.object({ statement: copy, detail: copy }).strict(),
      navigationAriaLabel: copy, sheetsAriaLabel: copy,
      navigation: z.object({ main: copy, about: copy, projects: copy }).strict(),
      profiles: z.array(z.object({ label: copy, url: z.string().url() }).strict()),
      theme: z.object({ switchToLight: copy, switchToDark: copy }).strict(),
      skipLink: copy, contactActions: z.object({ email: copy, resume: copy }).strict(), downloadResume: copy, credentialLink: copy,
      workshops: z.object({ certificate: copy, certificates: copy, scholarship: copy, scholarships: copy, closeLabel: copy, openPdf: copy }).strict(),
      projectLinks: z.object({ caseStudy: copy, sourceCode: copy, viewSource: copy, liveSite: copy, visitSite: copy, usedBy: copy, returnToMain: copy, notes: copy, previous: copy, next: copy, readingTime: copy, titlePath: copy, moreStack: copy, screens: copy }).strict(),
      viewer: z.object({ close: copy, previous: copy, next: copy }).strict(),
    }).strict(),
    z.object({
      category: z.literal('page-home'), title: copy, description: copy,
      sectionOrder: sectionOrder(resumeSections),
      sections: z.object({
        education: z.object({ heading: copy, ariaLabel: copy, description: copy.optional() }).strict(),
        experience: z.object({ heading: copy, ariaLabel: copy, description: copy.optional() }).strict(),
        projects: z.object({ heading: copy, ariaLabel: copy, description: copy.optional() }).strict(),
        honors: z.object({ heading: copy, ariaLabel: copy, description: copy.optional() }).strict(),
        skills: z.object({ heading: copy, ariaLabel: copy, description: copy.optional(), core: z.array(copy).max(4).optional(), usedInLabel: copy.optional(), moreLabel: copy.optional() }).strict(),
      }).strict(),
    }).strict(),
    z.object({
      category: z.literal('page-about'), title: copy, description: copy, sections: sectionOrder(aboutSections),
      timelineHeading: copy, timelineNow: copy,
      technicalSkillsHeading: copy, skillsNote: copy, skillsColumn: copy, skillsUsed: copy, skillsToolkit: copy,
      technicalSkills: z.array(z.object({ category: copy, items: z.array(copy).min(1) }).strict()).min(1),
      workshopsHeading: copy, workshopsAriaLabel: copy,
    }).strict(),
    z.object({ category: z.literal('page-projects'), title: copy, description: copy, sections: sectionOrder(projectSections), sectionHeading: copy, sectionAriaLabel: copy }).strict(),
    z.object({ category: z.literal('about'), title: copy, image: image.extend({ caption: copy }).strict().optional(), contactProfileLabels: z.array(copy).min(1).optional() }).strict(),
    z.object({ category: z.literal('honor'), ...ordered, month, badge: copy, meta: copy.optional(), summary: copy, certificatePath: copy.optional(), images: z.array(image).min(1).optional() }).strict(),
    z.object({ category: z.literal('education'), ...ordered, meta: copy, subtitle: copy, major: copy,
      learningLabel: copy, learning: z.array(z.object({ goal: copy, role: copy, practice: copy }).strict()).min(1),
      training: copy.optional(),
    }).strict(),
    z.object({ category: z.literal('experience'), ...ordered, organization: copy, organizationFullName: copy.optional(), date: copy.optional(), period: z.object({ from: month, to: month.optional() }).strict(), logo: image.optional(), facts: facts.optional(),
      stack: z.array(copy).min(1).optional(), project: copy.optional(),
      turnaround: z.object({
        label: copy, unit: copy,
        before: z.object({ label: copy, days: z.number().positive() }).strict(),
        after: z.object({ label: copy, minDays: z.number().positive(), maxDays: z.number().positive() }).strict(),
      }).strict().optional(),
    }).strict(),
    z.object({ category: z.literal('skill'), ...ordered }).strict(),
    z.object({
      category: z.literal('workshop'), ...ordered, issuerOrOrganizer: copy, date: copy.optional(), certificatePath: copy.optional(), tag: copy.optional(),
      certificateImages: z.array(image.extend({ certificatePath: copy, label: copy.optional() })).min(1).optional(),
    }).strict(),
    z.object({
      category: z.literal('project'), ...ordered, shortTitle: copy.optional(), description: copy, projectCategory: copy,
      date: copy.optional(), homeSummary: copy, stack: z.array(copy).min(1), repository: z.string().url().optional(), website: z.string().url().optional(),
      client: z.object({ name: copy, url: z.string().url() }).strict().optional(), certificatePath: copy.optional(),
      logo: image.optional(), featured: z.boolean().default(false), facts: facts.optional(),
      screens: z.array(image.extend({ caption: copy }).strict()).min(1).optional(), screensNote: copy.optional(),
      flow: z.object({ label: copy, steps }).strict().optional(),
      // The paper form shown beside the project, in a toned-down version of its logo color. Its rows default to the flow steps.
      record: z.object({ form: z.enum(['ledger', 'card', 'receipt', 'slip', 'sheet', 'directory']), color: z.enum(['red', 'green', 'yellow', 'brown', 'blue']), title: copy, rows: steps.optional() }).strict(),
    }).strict(),
  ]).refine((entry) => entry.category !== 'project' || entry.repository || entry.website, 'A project needs a repository or a website.'),
});

export const collections = { text };
