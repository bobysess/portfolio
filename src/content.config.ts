import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const webUrl = z.string().url().refine((value) => /^https?:\/\//i.test(value), {
	message: 'URL must use http or https',
});

const projects = defineCollection({
	loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		role: z.string().optional(),
		technologies: z.array(z.string()).optional(),
		tags: z.array(z.string()).optional(),
		date: z.coerce.date().optional(),
		repositoryUrl: webUrl.optional(),
		demoUrl: webUrl.optional(),
	}),
});

const blogs = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		date: z.coerce.date().optional(),
	}),
});

export const collections = { projects, blogs };
