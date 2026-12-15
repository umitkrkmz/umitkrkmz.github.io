import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const screenshotSchema = z.object({
  src: z.string(),
  alt: z.string(),
  caption: z.string().optional(),
});

const faqItemSchema = z.object({
  question: z.string(),
  answer: z.string(),
});

const pricingTierSchema = z.object({
  label: z.string(),
  price: z.string(),
  note: z.string().optional(),
  highlights: z.array(z.string()).min(1).optional(),
});

const featureItemSchema = z.object({
  name: z.string(),
  summary: z.string(),
  tier: z.enum(['free', 'pro', 'both']),
  technical: z.string().optional(),
  badge: z.string().optional(),
});

const featureGroupSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string(),
  summary: z.string(),
  defaultOpen: z.boolean().optional(),
  items: z.array(featureItemSchema).min(1),
});

const appThemeSchema = z.object({
  accent: z.string(),
  surfaceFrom: z.string(),
  surfaceTo: z.string(),
  borderTint: z.string(),
  shadowTint: z.string(),
  badgeBg: z.string(),
  badgeText: z.string(),
  backdropTone: z.string(),
});

const appLocaleSchema = z.object({
  tagline: z.string(),
  shortDescription: z.string(),
  description: z.string(),
  priceBadge: z.string(),
  pricingSummary: z.string(),
  pricingTiers: z.array(pricingTierSchema).min(1),
  requirements: z.array(z.string()).min(1),
  features: z.array(z.string()).min(1),
  featureGroups: z.array(featureGroupSchema).min(1).optional(),
  featuresPageDescription: z.string().optional(),
  trustHeadline: z.string().optional(),
  trustBody: z.string().optional(),
  archiveNotice: z.string().optional(),
  archiveNoticeShort: z.string().optional(),
  privacyHighlights: z.array(z.string()).min(1),
  cardImage: z.string(),
  cardImageAlt: z.string(),
  heroImage: z.string(),
  heroAlt: z.string(),
  screenshots: z.array(screenshotSchema).min(1),
  faqs: z.array(faqItemSchema).min(1),
  mediaCredit: z.string().optional(),
});

const apps = defineCollection({
  loader: glob({ pattern: '**/app.json', base: './src/content/apps' }),
  schema: z.object({
    slug: z.string().regex(/^[a-z0-9-]+$/),
    name: z.string(),
    order: z.number().int().positive(),
    featured: z.boolean().optional(),
    version: z.string(),
    releaseDate: z.string(),
    storeId: z.string().optional(),
    storeUrl: z.string().url().optional(),
    releasesUrl: z.string().url().optional(),
    githubUrl: z.string().url(),
    issuesUrl: z.string().url().optional(),
    supportUrl: z.string().url().optional(),
    archived: z.boolean().optional(),
    archivedDate: z.string().optional(),
    sourceModel: z.enum(['open-source', 'closed-source-open-docs']),
    licenseLabel: z.string(),
    networkModel: z.enum(['offline', 'local-first']),
    icon: z.string(),
    theme: appThemeSchema,
    tr: appLocaleSchema,
    en: appLocaleSchema,
  }),
});

const appDocs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/apps' }),
  schema: z.object({
    appSlug: z.string().regex(/^[a-z0-9-]+$/),
    docType: z.enum(['privacy', 'support', 'changelog']),
    lang: z.enum(['tr', 'en']),
    title: z.string(),
    description: z.string(),
    lastUpdated: z.string(),
  }),
});

const projectLocaleSchema = z.object({
  title: z.string(),
  subtitle: z.string(),
  summary: z.string(),
  highlights: z.array(z.string()).min(1),
  badge: z.string().optional(),
  archiveNote: z.string().optional(),
  previewImage: z.string().optional(),
  previewAlt: z.string().optional(),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/projects' }),
  schema: z.object({
    slug: z.string().regex(/^[a-z0-9-]+$/),
    order: z.number().int().positive(),
    category: z.enum(['engineering', 'ai']),
    repoUrl: z.string().url(),
    license: z.string(),
    version: z.string().optional(),
    archived: z.boolean().optional(),
    archivedDate: z.string().optional(),
    tags: z.array(z.string()).min(1),
    paper: z
      .object({
        title: z.string(),
        authors: z.string(),
        journal: z.string(),
        year: z.string(),
        volumeIssuePages: z.string(),
        doi: z.string(),
        doiUrl: z.string().url(),
      })
      .optional(),
    tr: projectLocaleSchema,
    en: projectLocaleSchema,
  }),
});

export const collections = {
  apps,
  appDocs,
  projects,
};
