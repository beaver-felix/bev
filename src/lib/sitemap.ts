import { HOME_SECTIONS } from '../data/site';
import { getPublishedNotes } from './notes';

export interface SitemapAnchor {
	name: string;
	href: string;
}

export interface SitemapRow {
	prefix: string;
	name: string;
	href?: string;
	anchors?: SitemapAnchor[];
}

export interface SitemapTree {
	rows: SitemapRow[];
	pageCount: number;
	noteCount: number;
}

interface TreeNode {
	segment: string;
	label?: string;
	href?: string;
	anchors?: SitemapAnchor[];
	children: Map<string, TreeNode>;
}

const PAGES_PREFIX = '/src/pages/';
const ROOT_LABEL = 'homepage/';
const IGNORED_ROOT_PAGES = new Set(['404', '500']);

const pageModules = import.meta.glob('/src/pages/**/*.{astro,md,mdx,html}', {
	query: '?raw',
	import: 'default',
});

let prodSitemapPromise: Promise<SitemapTree> | null = null;

function parseStaticPageSegments(filePath: string): string[] | null {
	if (!filePath.startsWith(PAGES_PREFIX)) return null;

	const relative = filePath.slice(PAGES_PREFIX.length);
	const rawSegments = relative.split('/');
	if (rawSegments.some((seg) => seg.startsWith('.') || seg.startsWith('_') || seg.includes('['))) {
		return null;
	}

	const filename = rawSegments.pop();
	if (!filename) return null;

	const dotIndex = filename.lastIndexOf('.');
	const stem = dotIndex === -1 ? filename : filename.slice(0, dotIndex);
	if (rawSegments.length === 0 && IGNORED_ROOT_PAGES.has(stem)) {
		return null;
	}

	return stem === 'index' ? rawSegments : [...rawSegments, stem];
}

function createNode(segment: string): TreeNode {
	return { segment, children: new Map() };
}

function insertPath(
	root: TreeNode,
	segments: string[],
	meta: { href: string; label?: string },
): void {
	let current = root;
	for (const segment of segments) {
		let child = current.children.get(segment);
		if (!child) {
			child = createNode(segment);
			current.children.set(segment, child);
		}
		current = child;
	}
	current.href = meta.href;
	if (meta.label) current.label = meta.label;
}

function formatNodeName(node: TreeNode): string {
	if (node.children.size > 0) return `${node.segment}/`;
	return node.label ?? node.segment;
}

function sortedChildren(node: TreeNode): TreeNode[] {
	return [...node.children.values()].sort(
		(a, b) =>
			formatNodeName(a).localeCompare(formatNodeName(b)) ||
			a.segment.localeCompare(b.segment),
	);
}

function flattenTree(root: TreeNode): SitemapRow[] {
	const rows: SitemapRow[] = [
		{
			prefix: '',
			name: ROOT_LABEL,
			href: root.href,
			anchors: root.anchors,
		},
	];

	const walk = (node: TreeNode, ancestorPrefix: string): void => {
		const children = sortedChildren(node);
		children.forEach((child, index) => {
			const isLast = index === children.length - 1;
			const branch = isLast ? '└── ' : '├── ';
			rows.push({
				prefix: `${ancestorPrefix}${branch}`,
				name: formatNodeName(child),
				href: child.href,
				anchors: child.anchors,
			});

			if (child.children.size > 0) {
				const nextPrefix = `${ancestorPrefix}${isLast ? '    ' : '│   '}`;
				walk(child, nextPrefix);
			}
		});
	};

	walk(root, '');
	return rows;
}

async function buildSitemapTree(): Promise<SitemapTree> {
	const root = createNode('');
	root.anchors = HOME_SECTIONS.filter((sec) => sec.isAnchor).map((sec) => ({
		name: `#${sec.id}`,
		href: `/#${sec.id}`,
	}));

	const notes = await getPublishedNotes();

	const seenPages = new Set<string>();
	for (const filePath of Object.keys(pageModules)) {
		const segments = parseStaticPageSegments(filePath);
		if (!segments) continue;

		const href = segments.length === 0 ? '/' : `/${segments.join('/')}/`;
		if (seenPages.has(href)) continue;
		seenPages.add(href);
		insertPath(root, segments, { href });
	}

	for (const item of notes) {
		const noteSegments = item.note.id.split('/').filter(Boolean);
		insertPath(root, ['notes', ...noteSegments], {
			href: item.href,
			label: item.note.data.title,
		});
	}

	return {
		rows: flattenTree(root),
		pageCount: seenPages.size,
		noteCount: notes.length,
	};
}

export function getSitemapTree(): Promise<SitemapTree> {
	if (import.meta.env.PROD) {
		prodSitemapPromise ??= buildSitemapTree();
		return prodSitemapPromise;
	}
	return buildSitemapTree();
}
