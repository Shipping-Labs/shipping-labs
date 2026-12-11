import { useEffect, useState } from 'react';

const COMPACT_AFTER_PX = 80;
const EXPAND_BELOW_PX = 28;

/** Shrinks the sticky header into a centered floating bar after the user scrolls. */
export function useHeaderCompact() {
	const [compact, setCompact] = useState(false);

	useEffect(() => {
		if (typeof window === 'undefined') return;

		const onScroll = () => {
			const y = window.scrollY;
			setCompact(prev => {
				if (!prev && y > COMPACT_AFTER_PX) return true;
				if (prev && y < EXPAND_BELOW_PX) return false;
				return prev;
			});
		};

		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	return compact;
}