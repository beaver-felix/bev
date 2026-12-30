import type { ChipItem, ChipVariant } from './chips';

export interface SocialLink {
	label: string;
	href: string;
	icon: string;
}

export interface LanguageProficiency {
	name: string;
	level: string;
	flag?: string;
}

export interface ProfileChipGroup {
	label: string;
	items: readonly ChipItem[];
	variant: ChipVariant;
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

const researchAreas: readonly ChipItem[] = [
	{ label: 'Natural Language & Speech Processing', icon: 'lucide:audio-waveform', color: '#88b04b' },
];
const technicalSkills: readonly ChipItem[] = [
	{ label: 'Speech Processing', icon: 'lucide:audio-lines', color: '#dc322f' },
	{ label: 'NLP', icon: 'lucide:languages', color: '#2e7d32' },
	{ label: 'Data Engineering', icon: 'lucide:workflow', color: '#ff694b' },
	{ label: 'DevOps', icon: 'lucide:server-cog', color: '#00add8' },
];
const programming: readonly ChipItem[] = [
	{ label: 'Python', icon: 'simple-icons:python', color: '#3776ab' },
	{ label: 'SQL', icon: 'lucide:database', color: '#dc322f' },
	{ label: 'Go', icon: 'simple-icons:go', color: '#00add8' },
	{ label: 'Scala', icon: 'simple-icons:scala', color: '#dc322f' },
	{ label: 'OCaml', icon: 'simple-icons:ocaml', color: '#ec6813' },
	{ label: 'C++', icon: 'simple-icons:cplusplus', color: '#00599c' },
];
const technologies: readonly ChipItem[] = [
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
	headline: 'Researching Speech and Language. Engineering Data, Operations and Reliability.',
	bio: 'I work across Speech Recognition, Language Processing, Data Engineering, and Reliability Engineering — with soft spot for Functional Programming, Symbolic System, and the Life Sciences.',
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
		{ name: 'Tiếng Việt', level: 'Native', flag: 'circle-flags:vn' },
		{ name: 'English', level: 'Advanced', flag: 'circle-flags:gb' },
		{ name: 'Deutsch', level: 'Basic', flag: 'circle-flags:de' },
	],
	interests: [
		'Languages',
		'Functional Programming',
		'Symbolic System',
		'Medical',
		'Biology',
	],
};
