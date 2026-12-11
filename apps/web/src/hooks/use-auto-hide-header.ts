import { useEffect, useState } from 'react';

const IDLE_BEFORE_HIDE_MS = 2600;
/** Brief delay after scroll so the bar does not flicker on tiny movements */
const REVEAL_AFTER_SCROLL_MS = 220;
const MIN_SCROLL_TO_HIDE = 72;

/**
 * Hides the sticky header after the user stops scrolling; reveals it again on scroll
 * (after a short debounce). Disabled when menus are open or motion is reduced.
 */
export function useAutoHideHeader(blocked: boolean) {
	const [hidden, setHidden] = useState(false);

	useEffect(() => {
		if (blocked) {
			setHidden(false);
			return;
		}

		if (typeof window === 'undefined') return;

		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reduced) {
			setHidden(false);
			return;
		}

		let hideTimer: ReturnType<typeof setTimeout> | undefined;
		let revealTimer: ReturnType<typeof setTimeout> | undefined;

		const clearTimers = () => {
			if (hideTimer) clearTimeout(hideTimer);
			if (revealTimer) clearTimeout(revealTimer);
			hideTimer = undefined;
			revealTimer = undefined;
		};

		const scheduleHide = () => {
			if (hideTimer) clearTimeout(hideTimer);
			hideTimer = setTimeout(() => {
				if (window.scrollY > MIN_SCROLL_TO_HIDE) setHidden(true);
			}, IDLE_BEFORE_HIDE_MS);
		};

		const onScroll = () => {
			if (hideTimer) clearTimeout(hideTimer);
			if (revealTimer) clearTimeout(revealTimer);

			revealTimer = setTimeout(() => {
				setHidden(false);
				scheduleHide();
			}, REVEAL_AFTER_SCROLL_MS);
		};

		scheduleHide();
		window.addEventListener('scroll', onScroll, { passive: true });

		return () => {
			clearTimers();
			window.removeEventListener('scroll', onScroll);
		};
	}, [blocked]);

	return hidden;
}