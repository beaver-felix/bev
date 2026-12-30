export interface Chip {
	label: string;
	icon?: string;
	color?: string;
}

export type ChipItem = string | Chip;

export type ChipVariant = 'default' | 'focus' | 'mono';

export function normalizeChip(item: ChipItem): Chip {
	return typeof item === 'string' ? { label: item } : item;
}
