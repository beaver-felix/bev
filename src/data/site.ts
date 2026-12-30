export interface HomeSection {
	index: string;
	id: 'reading' | 'profile' | 'projects' | 'notes' | 'sitemap';
	navLabel: string;
	isAnchor: boolean;
}

export const SITE = {
	url: 'https://beaver-felix.dev',
	defaultMetaRight: 'NOTES & WRITING',
	latestNotesCount: 1,
} as const;

export const HOME_SECTIONS: readonly HomeSection[] = [
	{ index: '00', id: 'reading', navLabel: 'Home', isAnchor: false },
	{ index: '01', id: 'profile', navLabel: 'Profile', isAnchor: true },
	{ index: '02', id: 'projects', navLabel: 'Projects', isAnchor: true },
	{ index: '03', id: 'notes', navLabel: 'Notes', isAnchor: true },
	{ index: '04', id: 'sitemap', navLabel: 'Sitemap', isAnchor: true },
];

export function normalizePath(pathname: string): string {
	return pathname.endsWith('/') ? pathname : `${pathname}/`;
}
