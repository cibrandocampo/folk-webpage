import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

/** The story of the band: one file per language. */
const about = defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/about' }) });

export const collections = { about };
