import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import type { DigitalGrowthPageData } from '@/data/catalog/flagships/digital-growth-flagship-data';

export function GrowthMetricsPulse({ metrics }: { metrics: DigitalGrowthPageData['pulseMetrics'] }) {
	const reduced = useReducedMotion();
	const [on, setOn] = useState(0);

	useEffect(() => {
		if (reduced) return;
		const t = window.setInterval(() => setOn(i => (i + 1) % metrics.length), 3200);
		return () => window.clearInterval(t);
	}, [metrics.length, reduced]);

	return (
		<section className="cxp-band-dark cxp-band-full cxp-growth-pulse-band" aria-label="Outcome metrics">
			<div className="cxp-wrap cxp-growth-pulse">
				<p className="eyebrow">OUTCOMES WE TARGET</p>
				<ul>
					{metrics.map((m, i) => {
						const active = i === on;
						return (
							<motion.li
								key={m.label}
								className={active ? 'on' : ''}
								animate={active && !reduced ? { scale: [1, 1.02, 1] } : undefined}
								transition={{ duration: 2.4, repeat: Infinity }}
							>
								<span className="cxp-growth-pulse-label">{m.label}</span>
								<span className="cxp-growth-pulse-values">
									<em>{m.from}</em>
									<motion.span
										className="cxp-growth-pulse-arrow"
										animate={active ? { x: [0, 6, 0] } : undefined}
										transition={{ duration: 1.6, repeat: Infinity }}
										aria-hidden
									>
										→
									</motion.span>
									<strong>{m.to}</strong>
								</span>
							</motion.li>
						);
					})}
				</ul>
			</div>
		</section>
	);
}