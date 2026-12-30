// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkToc from 'remark-toc';

// https://astro.build/config
export default defineConfig({
	site: process.env.PAGES_ORIGIN,
	base: process.env.PAGES_BASE_PATH ? `${process.env.PAGES_BASE_PATH}/` : '/',
	markdown: {
		processor: unified({
			remarkPlugins: [[remarkToc, { heading: 'contents' }]],
		}),
	},
});
