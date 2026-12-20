import { defineCollection, z } from 'astro:content';

const wiki = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    category: z.string(),
    order: z.number().default(99),
    pinned: z.number().default(0),
    password: z.string().optional(),
    tags: z.array(z.string()).default([]),
    updated: z.coerce.date().optional(),
    summary: z.string().optional(),
  }),
});

const solutions = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    contest: z.string(),
    platform: z.enum(['CF', 'AT', 'OI', 'Other']).default('CF'),
    contestUrl: z.string().url().optional(),
    pinned: z.number().default(0),
    password: z.string().optional(),
    problems: z.array(
      z.object({
        id: z.string(),
        rating: z.number().optional(),
        status: z.enum(['ac', 'upsolved', 'todo']).default('upsolved'),
      })
    ).default([]),
    tags: z.array(z.string()).default([]),
    summary: z.string().optional(),
  }),
});

const diary = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    weather: z.string().optional(),
    pinned: z.number().default(0),
    password: z.string().optional(),
    summary: z.string().optional(),
  }),
});

export const collections = { wiki, solutions, diary };
