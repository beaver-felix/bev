const RAIL_STORAGE_KEY = 'bev-rail';
const MOBILE_MEDIA = '(max-width: 780px)';

interface ScrollSpyOptions {
	topResetId?: string;
	offsetRatio?: number;
}

function bindScrollSpy(
	elements: HTMLElement[],
	onActive: (id: string) => void,
	options: ScrollSpyOptions = {},
): void {
	if (elements.length === 0) return;

	const { topResetId, offsetRatio = 0.28 } = options;
	let currentId: string | null = null;
	let rafId = 0;

	const emit = (id: string) => {
		if (id === currentId) return;
		currentId = id;
		onActive(id);
	};

	const update = () => {
		rafId = 0;

		if (topResetId && window.scrollY < 80) {
			emit(topResetId);
			return;
		}

		const scrollBottom = window.innerHeight + window.scrollY;
		if (scrollBottom >= document.documentElement.scrollHeight - 24) {
			const last = elements[elements.length - 1];
			if (last?.id) emit(last.id);
			return;
		}

		const threshold = Math.min(180, window.innerHeight * offsetRatio);
		let nextId = topResetId ?? elements[0].id;
		for (const el of elements) {
			if (el.getBoundingClientRect().top <= threshold) {
				nextId = el.id;
			}
		}

		if (nextId) emit(nextId);
	};

	const schedule = () => {
		if (rafId !== 0) return;
		rafId = window.requestAnimationFrame(update);
	};

	window.addEventListener('scroll', schedule, { passive: true });
	window.addEventListener('resize', schedule, { passive: true });
	update();
}

function initRailToggle(): void {
	const toggle = document.querySelector<HTMLButtonElement>('.rail-toggle');
	const rail = document.querySelector<HTMLElement>('#site-rail');
	if (!toggle || !rail) return;

	const mobileQuery = window.matchMedia(MOBILE_MEDIA);

	const syncState = (collapsed: boolean) => {
		if (collapsed) document.documentElement.dataset.rail = 'collapsed';
		else delete document.documentElement.dataset.rail;

		toggle.setAttribute('aria-expanded', String(!collapsed));
		rail.inert = !mobileQuery.matches && collapsed;
	};

	syncState(document.documentElement.dataset.rail === 'collapsed');

	toggle.addEventListener('click', () => {
		const nextCollapsed = document.documentElement.dataset.rail !== 'collapsed';
		syncState(nextCollapsed);
		try {
			localStorage.setItem(RAIL_STORAGE_KEY, nextCollapsed ? 'collapsed' : 'open');
		} catch (err) {
			console.debug('rail state persist skipped', err);
		}
	});

	mobileQuery.addEventListener('change', () => {
		syncState(document.documentElement.dataset.rail === 'collapsed');
	});
}

function initNavigation(): void {
	const menu = document.querySelector<HTMLDetailsElement>('.mobile-menu');
	if (!menu) return;

	const mobileQuery = window.matchMedia(MOBILE_MEDIA);
	menu.open = !mobileQuery.matches;

	mobileQuery.addEventListener('change', (e) => {
		menu.open = !e.matches;
	});

	if (mobileQuery.matches) return;

	const rail = document.querySelector<HTMLElement>('#site-rail');
	const active = rail?.querySelector<HTMLElement>('[aria-current="page"]');
	if (rail && active && active.offsetTop > rail.clientHeight - 100) {
		rail.scrollTop = active.offsetTop - rail.clientHeight / 2;
	}
}

function initHomeSectionSpy(): void {
	if (!document.body.classList.contains('home-page')) return;

	const navLinks = [
		...document.querySelectorAll<HTMLAnchorElement>('#site-rail a[data-section]'),
	];
	if (navLinks.length === 0) return;

	const menu = document.querySelector<HTMLDetailsElement>('.mobile-menu');
	const mobileQuery = window.matchMedia(MOBILE_MEDIA);

	const setActive = (id: string) => {
		for (const link of navLinks) {
			const match = link.dataset.section === id;
			link.classList.toggle('active', match);
			if (match) link.setAttribute('aria-current', 'location');
			else link.removeAttribute('aria-current');
		}
	};

	for (const link of navLinks) {
		link.addEventListener('click', () => {
			if (link.dataset.section) setActive(link.dataset.section);
			if (menu && mobileQuery.matches) menu.open = false;
		});
	}

	const sections = navLinks
		.map((link) => (link.dataset.section ? document.getElementById(link.dataset.section) : null))
		.filter((el): el is HTMLElement => el !== null && el.id !== 'reading');

	bindScrollSpy(sections, setActive, { topResetId: 'reading' });
}

function initCopyButtons(): void {
	const timers = new WeakMap<HTMLButtonElement, number>();

	for (const button of document.querySelectorAll<HTMLButtonElement>('.copy-code')) {
		button.addEventListener('click', async () => {
			const codeEl = button.closest('.code-card')?.querySelector('pre code');
			if (!codeEl) return;

			const prevTimer = timers.get(button);
			if (prevTimer !== undefined) window.clearTimeout(prevTimer);

			try {
				await navigator.clipboard.writeText(codeEl.textContent ?? '');
				button.textContent = 'Copied';
			} catch (err) {
				console.debug('clipboard write unavailable', err);
				button.textContent = 'Select to copy';
				const selection = window.getSelection();
				if (selection) {
					const range = document.createRange();
					range.selectNodeContents(codeEl);
					selection.removeAllRanges();
					selection.addRange(range);
				}
			}

			const timerId = window.setTimeout(() => {
				button.textContent = 'Copy';
				timers.delete(button);
			}, 1800);
			timers.set(button, timerId);
		});
	}
}

function initTocScrollspy(): void {
	const tocLinks = [...document.querySelectorAll<HTMLAnchorElement>('.page-toc nav a')];
	if (tocLinks.length === 0) return;

	const headings = [
		...document.querySelectorAll<HTMLElement>(
			'article.reader-prose h2[id], article.reader-prose h3[id]',
		),
	];

	bindScrollSpy(headings, (id) => {
		for (const link of tocLinks) {
			link.classList.toggle('current', link.hash === `#${id}`);
		}
	});
}

initRailToggle();
initNavigation();
initHomeSectionSpy();
initCopyButtons();
initTocScrollspy();
