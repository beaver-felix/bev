import type { ShikiTransformer } from '@shikijs/types';
import type { Element, ElementContent } from 'hast';

const CONSOLE_LANGS = new Set(['bash', 'sh', 'shell', 'zsh', 'console', 'output']);

function h(
	tagName: string,
	properties: Record<string, unknown>,
	children: ElementContent[],
): Element {
	return {
		type: 'element',
		tagName,
		properties,
		children,
	};
}

export const codeCardTransformer: ShikiTransformer = {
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
