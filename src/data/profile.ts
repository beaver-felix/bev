export interface SocialLink {
	label: string;
	href: string;
	icon: string;
}

export interface ProfileChip {
	label: string;
	icon?: string;
	color?: string;
}

export type ProfileChipItem = string | ProfileChip;

export function normalizeChip(item: ProfileChipItem): ProfileChip {
	return typeof item === 'string' ? { label: item } : item;
}

export interface LanguageProficiency {
	name: string;
	level: string;
	flag?: string;
}

export type ProfileChipVariant = 'default' | 'focus' | 'mono';

export interface ProfileChipGroup {
	label: string;
	items: readonly ProfileChipItem[];
	variant: ProfileChipVariant;
}

export interface Profile {
	name: string;
	tagline: string;
	headline: string;
	bio: string;
	socials: readonly SocialLink[];
	chipGroups: readonly ProfileChipGroup[];
	languages: readonly LanguageProficiency[];
	interests: readonly string[];
}

const researchAreas: readonly ProfileChipItem[] = [
	{ label: 'Natural Language & Speech Processing', icon: 'lucide:audio-waveform', color: '#88b04b' },
];
const technicalSkills: readonly ProfileChipItem[] = [
	{ label: 'Speech Processing', icon: 'lucide:audio-lines', color: '#dc322f' },
	{ label: 'NLP', icon: 'lucide:languages', color: '#2e7d32' },
	{ label: 'Data Engineering', icon: 'lucide:workflow', color: '#ff694b' },
	{ label: 'DevOps', icon: 'lucide:server-cog', color: '#00add8' },
];
const programming: readonly ProfileChipItem[] = [
	{ label: 'Python', icon: 'simple-icons:python', color: '#3776ab' },
	{ label: 'SQL', icon: 'lucide:database', color: '#dc322f' },
	{ label: 'Go', icon: 'simple-icons:go', color: '#00add8' },
	{ label: 'Scala', icon: 'simple-icons:scala', color: '#dc322f' },
	{ label: 'OCaml', icon: 'simple-icons:ocaml', color: '#ec6813' },
	{ label: 'C++', icon: 'simple-icons:cplusplus', color: '#00599c' },
];
const technologies: readonly ProfileChipItem[] = [
	{ label: 'Dbt', icon: 'simple-icons:dbt', color: '#ff694b' },
	{ label: 'SymPy', icon: 'simple-icons:sympy', color: '#2e7d32' },
	{ label: 'PyTorch', icon: 'simple-icons:pytorch', color: '#ee4c2c' },
	{ label: 'JAX', icon: 'jax', color: '#2e7d32' },
	{ label: 'Docker', icon: 'simple-icons:docker', color: '#2496ed' },
	{ label: 'Linux', icon: 'simple-icons:linux', color: '#00599c' },
	{ label: 'Ansible', icon: 'simple-icons:ansible', color: '#dc322f' },
];

export const profile: Profile = {
	name: 'Felix Nguyễn',
	tagline: 'IT — Knowledge Technology Undergraduate at FIT-HCMUS',
	headline: 'Speech Processing, NLP, Data Engineering, DevOps and Reliability Engineering',
	bio: 'I work across Speech Processing, Languages, Data, and Reliability Engineering — with a soft spot for Functional Programming, Computer Algebra, and the Life Sciences.',
	socials: [
		{
			label: 'Ho Chi Minh City',
			href: 'https://maps.app.goo.gl/dvTur91g2eqFuZwW7',
			icon: 'location',
		},
		{
			label: 'GitHub',
			href: 'https://github.com/beaver-felix/',
			icon: 'github',
		},
		{
			label: 'LinkedIn',
			href: 'https://linkedin.com/in/beaver-felix',
			icon: 'linkedin',
		},
		{
			label: 'Facebook',
			href: 'https://facebook.com/043c39/',
			icon: 'facebook',
		},
		{
			label: 'Email',
			href: 'mailto:cuong.m9325@gmail.com',
			icon: 'gmail',
		},
	],
	chipGroups: [
		{ label: 'Research Areas', items: researchAreas, variant: 'focus' },
		{ label: 'Technical Skills', items: technicalSkills, variant: 'default' },
		{ label: 'Programming', items: programming, variant: 'mono' },
		{ label: 'Technologies', items: technologies, variant: 'mono' },
	],
	languages: [
		{ name: 'Vietnamese', level: 'Native', flag: 'circle-flags:vn' },
		{ name: 'English', level: 'Advanced', flag: 'circle-flags:gb' },
	],
	interests: [
		'Languages',
		'Functional Programming',
		'Computer Algebra',
		'Medical',
		'Biology',
	],
};
