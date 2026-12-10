import { useEffect } from 'react';

/** Inner catalog pages only — does not change homepage header styles globally unless shell is active. */
export function useCatalogChrome(shellId: string) {
	useEffect(() => {
		document.body.dataset.catalogShell = shellId;
		const sentinels = document.querySelectorAll<HTMLElement>('[data-cxp-light-band]');
		const headerOffset = 88;

		const observer = new IntersectionObserver(
			entries => {
				const anyLight = entries.some(e => e.isIntersecting && e.intersectionRatio > 0);
				if (anyLight) document.body.dataset.headerOnLight = 'true';
				else if (!document.querySelector('[data-cxp-light-band]')) document.body.removeAttribute('data-header-on-light');
			},
			{ rootMargin: `-${headerOffset}px 0px 0px 0px`, threshold: [0, 0.08] },
		);

		const checkAll = () => {
			let hit = false;
			sentinels.forEach(el => {
				const rect = el.getBoundingClientRect();
				if (rect.top < headerOffset + 40 && rect.bottom > headerOffset) hit = true;
			});
			if (hit) document.body.dataset.headerOnLight = 'true';
			else document.body.removeAttribute('data-header-on-light');
		};

		sentinels.forEach(el => observer.observe(el));
		window.addEventListener('scroll', checkAll, { passive: true });
		checkAll();

		return () => {
			delete document.body.dataset.catalogShell;
			document.body.removeAttribute('data-header-on-light');
			observer.disconnect();
			window.removeEventListener('scroll', checkAll);
		};
	}, [shellId]);
}