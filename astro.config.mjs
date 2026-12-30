// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const CONSOLE_LANGS = new Set(['bash', 'sh', 'shell', 'zsh', 'console', 'output']);

/**
 * @param {string} tagName
 * @param {Record<string, unknown>} properties
 * @param {import('hast').ElementContent[]} children
 * @returns {import('hast').Element}
 */
const h = (tagName, properties, children) => ({
	type: 'element',
	tagName,
	properties,
	children,
});

/** @type {import('@shikijs/types').ShikiTransformer} */
const codeCardTransformer = {
	name: 'editorial-code-card',
	pre(node) {
		delete node.properties.style;
	},
	root(hast) {
		const lang = (this.options.lang || 'text').toLowerCase();
		const isConsole = CONSOLE_LANGS.has(lang);
		const label = lang === 'plaintext' || lang === 'text' ? 'TEXT' : lang.toUpperCase();

		const tools = h('div', { className: ['code-tools'] }, [
			h('span', {}, [{ type: 'text', value: label }]),
			h('button', { type: 'button', className: ['copy-code'], 'aria-label': 'Copy code' }, [
				{ type: 'text', value: 'Copy' },
			]),
		]);

		return {
			type: 'root',
			children: [
				h('div', { className: isConsole ? ['code-card', 'console'] : ['code-card'] }, [
					tools,
					...hast.children,
				]),
			],
		};
	},
};

// https://astro.build/config
export default defineConfig({
	site: 'https://beaver-felix.dev',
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
			name: 'Inter',
			cssVariable: '--font-inter',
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
	markdown: {
		shikiConfig: {
			theme: 'github-light',
			transformers: [codeCardTransformer],
		},
	},
});
