import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Reveals `total` demo rows one by one, holds the finished state, then loops.
 * Reduced motion shows the finished state immediately.
 */
export function useDemoReveal(total: number, { stepMs = 650, startMs = 350, holdMs = 2600 } = {}) {
	const reduced = useReducedMotion();
	const [shown, setShown] = useState(reduced ? total : 0);

	useEffect(() => {
		if (reduced) {
			setShown(total);
			return;
		}
		const delay = shown === 0 ? startMs : shown < total ? stepMs : holdMs;
		const t = setTimeout(() => setShown(s => (s >= total ? 0 : s + 1)), delay);
		return () => clearTimeout(t);
	}, [shown, total, reduced, stepMs, startMs, holdMs]);

	return {
		shown,
		done: shown >= total,
		/** Class for the i-th revealed element. */
		cls: (i: number, base = '') => `${base}${base ? ' ' : ''}cxp-reveal${i < shown ? ' is-in' : ''}`,
	};
}
