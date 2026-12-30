const dateFormatter = new Intl.DateTimeFormat('en-US', {
	year: 'numeric',
	month: 'short',
	day: 'numeric',
	timeZone: 'UTC',
});

export function formatIndex(n: number): string {
	return String(n).padStart(2, '0');
}

export function formatDate(date: Date): string {
	return dateFormatter.format(date);
}

export function formatIsoDate(date: Date): string {
	return date.toISOString().slice(0, 10);
}

export function formatCount(
	count: number,
	singular: string,
	plural = `${singular}s`,
): string {
	return `${count} ${count === 1 ? singular : plural}`;
}

export function normalizePath(pathname: string): string {
	return pathname.endsWith('/') ? pathname : `${pathname}/`;
}

export function isExternalHref(href: string): boolean {
	return /^(?:https?:)?\/\//i.test(href);
}

export function externalLinkAttrs(href: string): {
	target?: '_blank';
	rel?: 'noopener noreferrer';
} {
	return isExternalHref(href)
		? { target: '_blank', rel: 'noopener noreferrer' }
		: {};
}
