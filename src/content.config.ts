import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const notes = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './content/notes' }),
	schema: z.object({
		title: z.string().trim().min(1),
		description: z.string().trim().min(1),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		category: z.string().trim().min(1).default('NOTE'),
		tags: z.array(z.string().trim().min(1)).default([]),
		draft: z.boolean().default(false),
	}),
});

export const collections = { notes };
