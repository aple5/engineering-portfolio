import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    summary: z.string(),
    order: z.number().int(),
    status: z.string(),
    role: z.string(),
    context: z.string(),
    tools: z.array(z.string()),
    highlights: z.array(z.string()).optional(),
    hero: z.string(),
    heroAlt: z.string(),
    heroCaption: z.string().optional(),
    heroMeta: z.string().optional(),
    category: z.string(),
    result: z.string().optional(),
    specs: z
      .array(
        z.object({
          label: z.string(),
          value: z.string(),
          detail: z.string().optional(),
        }),
      )
      .optional(),
    gallery: z.array(
      z.object({
        src: z.string(),
        alt: z.string(),
        caption: z.string(),
        kind: z.enum(['render', 'drawing']).default('render'),
        label: z.string().optional(),
      }),
    ),
  }),
});

export const collections = { projects };
