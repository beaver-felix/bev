export type SocialIconKey = 'location' | 'github' | 'linkedin' | 'facebook' | 'gmail';

export interface SocialLink {
	label: string;
	href: string;
	icon: SocialIconKey;
	external: boolean;
}

export interface LanguageProficiency {
	name: string;
	level: string;
}

export type ProfileChipVariant = 'default' | 'focus' | 'mono';

export interface ProfileChipGroup {
	label: string;
	items: readonly string[];
	variant: ProfileChipVariant;
}

export interface Profile {
	name: string;
	tagline: string;
	headline: string;
	bio: string;
	socials: readonly SocialLink[];
	researchAreas: readonly string[];
	technicalSkills: readonly string[];
	programming: readonly string[];
	technologies: readonly string[];
	chipGroups: readonly ProfileChipGroup[];
	languages: readonly LanguageProficiency[];
	interests: readonly string[];
}

const researchAreas = ['Speech Processing'] as const;
const technicalSkills = [
	'NLP',
	'Speech Processing',
	'Data Engineering',
	'SRE',
	'DevOps',
] as const;
const programming = ['SQL', 'Python', 'Scala', 'Go', 'OCaml', 'C++'] as const;
const technologies = [
	'dbt',
	'PySpark',
	'JAX',
	'SymPy',
	'PyTorch',
	'Linux',
	'Ansible',
	'Docker',
] as const;

export const profile: Profile = {
	name: 'Beaver Felix',
	tagline: 'Notes, code & technical writing',
	headline: 'Speech Processing, NLP & Systems Engineering',
	bio: 'I work across speech processing, natural language processing, data engineering, and reliable infrastructure—with a soft spot for programming languages, computer algebra, formal verification, and the life sciences.',
	socials: [
		{
			label: 'Ho Chi Minh City',
			href: 'https://maps.app.goo.gl/dvTur91g2eqFuZwW7',
			icon: 'location',
			external: true,
		},
		{
			label: 'GitHub',
			href: 'https://github.com/beaver-felix/',
			icon: 'github',
			external: true,
		},
		{
			label: 'LinkedIn',
			href: 'https://linkedin.com/in/beaver-felix',
			icon: 'linkedin',
			external: true,
		},
		{
			label: 'Facebook',
			href: 'https://facebook.com/043c39/',
			icon: 'facebook',
			external: true,
		},
		{
			label: 'Email',
			href: 'mailto:cuong.m9325@gmail.com',
			icon: 'gmail',
			external: false,
		},
	],
	researchAreas,
	technicalSkills,
	programming,
	technologies,
	chipGroups: [
		{ label: 'Research Areas', items: researchAreas, variant: 'focus' },
		{ label: 'Technical Skills', items: technicalSkills, variant: 'default' },
		{ label: 'Programming', items: programming, variant: 'mono' },
		{ label: 'Technologies', items: technologies, variant: 'mono' },
	],
	languages: [
		{ name: 'Vietnamese', level: 'Native' },
		{ name: 'English', level: 'Advanced' },
	],
	interests: [
		'Languages',
		'Computer Algebra',
		'Formal Verification',
		'Medical',
		'Biology',
	],
};
