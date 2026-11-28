import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Verplichte frontmatter per hoofdstuk. Ontbreekt er iets, dan faalt de build.
const quizVraag = z.object({
  vraag: z.string().min(5),
  opties: z.array(z.string()).min(2).max(5),
  juist: z.number().int().min(0),
  uitleg: z.string().min(5),
});

const chapters = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/chapters' }),
  schema: z.object({
    id: z.string().regex(/^\d{1,2}\.\d{1,2}$/, 'id moet de vorm "2.4" hebben'),
    module: z.number().int().min(0).max(12),
    titel: z.string().min(3),
    duur: z.number().int().min(1).max(15),
    niveau: z.enum(['basis', 'gemiddeld', 'gevorderd']),
    leerdoelen: z.array(z.string()).min(1),
    tags: z.array(z.string()).min(1),
    bronnen: z.array(z.object({ titel: z.string(), url: z.string().url() })).min(1),
    quiz: z.array(quizVraag).min(2).max(4),
  }),
});

export const collections = { chapters };
