export interface Project {
	title: string;
	summary: string;
	stack: readonly string[];
	year: string;
	status?: 'Active' | 'Archived' | 'WIP';
	repo?: string;
	demo?: string;
}

export const projects: readonly Project[] = [
	// {
	// 	title: 'beaver-felix.dev',
	// 	summary:
	// 		'Personal site and technical notebook built with an editorial monograph layout, self-hosted variable fonts, Shiki code cards, and Markdown content collections.',
	// 	stack: ['Astro', 'TypeScript', 'Tailwind CSS'],
	// 	year: '2026',
	// 	status: 'Active',
	// 	repo: 'https://github.com/beaver-felix/bev',
	// 	demo: '/',
	// },
];
