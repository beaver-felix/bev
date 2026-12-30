import type { ChipItem } from './chips';

export type ProjectStatus = 'Active' | 'WIP' | 'Archived';

export interface ProjectStatusMeta {
	label: string;
	icon: string;
	color: string;
}

export const PROJECT_STATUS_META: Record<ProjectStatus, ProjectStatusMeta> = {
	Active: {
		label: 'Active',
		icon: 'lucide:circle-dot',
		color: '#2e7d32',
	},
	WIP: {
		label: 'WIP',
		icon: 'lucide:wrench',
		color: '#c97a1e',
	},
	Archived: {
		label: 'Archived',
		icon: 'lucide:archive',
		color: '#68777e',
	},
};

export interface Project {
	title: string;
	summary: string;
	stack: readonly ChipItem[];
	year: string;
	status?: ProjectStatus;
	repo?: string;
	demo?: string;
}

export const projects: readonly Project[] = [
	{
		title: 'NoEngine',
		summary:
			'Agentic System tailored for competing in MIT\'s Battlecode 2027. (p/s: The repo is currently set in private and will later be opened to public after competition\'s end.)',
		stack: [
			{ label: 'Scala', icon: 'simple-icons:scala', color: '#dc322f' },
			{ label: 'JVM', icon: 'simple-icons:openjdk', color: '#d97706' },
		],
		year: '2027',
		status: 'WIP',
		repo: 'https://github.com/beaver-felix/NoEngine-Battlecode-2027',
		demo: '/',
	},
	{
		title: 'Who Speak AI',
		summary:
			'A real-time and secure Voice-Authenticated Assistant. Using fine-tuned RawNet3 for speaker verification, security provided via homomorphic encryption and personalized help with MCP.',
		stack: [
			{ label: 'Python', icon: 'simple-icons:python', color: '#3776ab' },
			{ label: 'FastAPI', icon: 'simple-icons:fastapi', color: '#009688' },
			{ label: 'PyTorch', icon: 'simple-icons:pytorch', color: '#ee4c2c' },
			{ label: 'SQLite', icon: 'simple-icons:sqlite', color: '#0f80cc' },
			{ label: 'Pipecat', icon: 'simple-icons:pipecat', color: '#6366f1' },
			{ label: 'MCP', icon: 'simple-icons:modelcontextprotocol', color: '#7c5646' },
		],
		year: '2026',
		status: 'Active',
		repo: 'https://github.com/beaver-felix/WhoSpeakAI',
		demo: '/',
	},
	{
		title: 'AIC Search',
		summary:
			'Fast Multimodal Video/Frame Retrieval System for VBS-style competitions — Ho Chi Minh City\'s AI Challenge 2026: Search keyframes by visual semantics, Vietnamese-language Speech transcripts, or both.',
		stack: [
			{ label: 'Python', icon: 'simple-icons:python', color: '#3776ab' },
			{ label: 'FastAPI', icon: 'simple-icons:fastapi', color: '#009688' },
			{ label: 'PyTorch', icon: 'simple-icons:pytorch', color: '#ee4c2c' },
			{ label: 'Elasticsearch', icon: 'simple-icons:elasticsearch', color: '#0077cc' },
			{ label: 'RAG', icon: 'lucide:database-zap', color: '#88b04b' },
		],
		year: '2026',
		status: 'Archived',
		repo: 'https://github.com/tanp21/AIC2026-ErlingHalulu',
		demo: '/',
	},
];
