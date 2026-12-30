import { getCollection, type CollectionEntry } from 'astro:content';

export type Note = CollectionEntry<'notes'>;

export interface IndexedNote {
	note: Note;
	index: string;
	href: string;
}

const dateFormatter = new Intl.DateTimeFormat('en-US', {
	year: 'numeric',
	month: 'short',
	day: 'numeric',
	timeZone: 'UTC',
});

let prodNotesPromise: Promise<IndexedNote[]> | null = null;

export function formatIndex(n: number): string {
	return String(n).padStart(2, '0');
}

export function formatDate(date: Date): string {
	return dateFormatter.format(date);
}

export function formatIsoDate(date: Date): string {
	return date.toISOString().slice(0, 10);
}

async function loadPublishedNotes(): Promise<IndexedNote[]> {
	const entries = await getCollection('notes', ({ data }) => !data.draft);
	const chronological = [...entries].sort(
		(a, b) => a.data.pubDate.valueOf() - b.data.pubDate.valueOf() || a.id.localeCompare(b.id),
	);

	return chronological
		.map((note, i) => ({
			note,
			index: formatIndex(i + 1),
			href: `/notes/${note.id}/`,
		}))
		.reverse();
}

/**
 * Returns published notes sorted newest-first with stable chronological
 * indices (`01` = earliest note). Memoized during production builds.
 */
export function getPublishedNotes(): Promise<IndexedNote[]> {
	if (import.meta.env.PROD) {
		prodNotesPromise ??= loadPublishedNotes();
		return prodNotesPromise;
	}
	return loadPublishedNotes();
}

export function getNoteNeighbors(
	notesNewestFirst: readonly IndexedNote[],
	currentId: string,
): { prev: IndexedNote | null; next: IndexedNote | null } {
	const idx = notesNewestFirst.findIndex((item) => item.note.id === currentId);
	if (idx === -1) return { prev: null, next: null };

	return {
		prev: notesNewestFirst[idx + 1] ?? null,
		next: notesNewestFirst[idx - 1] ?? null,
	};
}
