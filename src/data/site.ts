import { formatIndex } from '../lib/utils';

export type HomeSectionId = 'about' | 'projects' | 'notes' | 'background' | 'sitemap';

export interface HomeSection {
	index: string;
	id: HomeSectionId;
	navLabel: string;
	isRoot?: boolean;
	isGlobal?: boolean;
}

export const RAIL_STORAGE_KEY = 'bev-rail';
export const MOBILE_MEDIA = '(max-width: 780px)';

export const SITE = {
	url: 'https://beaver-felix.dev',
	repoUrl: 'https://github.com/beaver-felix/bev',
	license: 'Apache-2.0',
	licenseUrl: 'https://github.com/beaver-felix/bev/blob/main/LICENSE',
	copyrightYear: 2026,
	defaultMetaRight: 'NOTES & WRITING',
	latestNotesCount: 1,
} as const;

const ORDERED_SECTIONS: readonly Omit<HomeSection, 'index'>[] = [
	{ id: 'about', navLabel: 'Home', isRoot: true },
	{ id: 'projects', navLabel: 'Projects' },
	{ id: 'notes', navLabel: 'Notes' },
	{ id: 'background', navLabel: 'Background' },
	{ id: 'sitemap', navLabel: 'Sitemap', isGlobal: true },
];

export const HOME_SECTIONS: readonly HomeSection[] = ORDERED_SECTIONS.map((sec, idx) => ({
	...sec,
	index: formatIndex(idx),
}));

export function getSectionHref(section: HomeSection, isHome: boolean): string {
	if (isHome || section.isGlobal) return `#${section.id}`;
	if (section.isRoot) return '/';
	return `/#${section.id}`;
}
