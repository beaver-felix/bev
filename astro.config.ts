import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';
import { SITE } from './src/data/site';
import { codeCardTransformer } from './src/lib/shiki';

// https://astro.build/config
export default defineConfig({
	site: SITE.url,
	trailingSlash: 'always',
	fonts: [
		{
			provider: fontProviders.google(),
			name: 'Source Serif 4',
			cssVariable: '--font-source-serif',
			weights: ['400 700'],
			styles: ['normal', 'italic'],
			subsets: ['latin', 'vietnamese'],
			fallbacks: ['Charter', 'Bitstream Charter', 'Georgia', 'serif'],
		},
		{
			provider: fontProviders.google(),
			name: 'IBM Plex Sans',
			cssVariable: '--font-ibm-plex-sans',
			weights: ['400 700'],
			styles: ['normal'],
			subsets: ['latin', 'vietnamese'],
			fallbacks: ['Segoe UI', 'system-ui', 'sans-serif'],
		},
		{
			provider: fontProviders.google(),
			name: 'JetBrains Mono',
			cssVariable: '--font-jetbrains-mono',
			weights: ['400 600'],
			styles: ['normal', 'italic'],
			subsets: ['latin', 'vietnamese'],
			fallbacks: ['SFMono-Regular', 'Consolas', 'monospace'],
		},
	],
	vite: {
		plugins: [tailwindcss()],
	},
	integrations: [icon()],
	markdown: {
		shikiConfig: {
			theme: 'github-light',
			transformers: [codeCardTransformer],
		},
	},
});
