import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Wrench } from 'lucide-react';

const FEED = [
	'Conversation flows tuned from transcript review',
	'Policy doc re-indexed',
	'Escalation threshold updated',
	'Security patch on channel connector',
];

export function ChatbotMaintenancePanel() {
	const reduced = useReducedMotion();
	const [uptime, setUptime] = useState(reduced ? 99.9 : 98.2);
	const [activeIdx, setActiveIdx] = useState(0);

	useEffect(() => {
		if (reduced) return;
		const start = performance.now();
		const duration = 1200;
		let frame = 0;
		const tick = (now: number) => {
			const t = Math.min(1, (now - start) / duration);
			const eased = 1 - (1 - t) ** 3;
			setUptime(98.2 + eased * 1.7);
			if (t < 1) frame = requestAnimationFrame(tick);
		};
		frame = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(frame);
	}, [reduced]);

	useEffect(() => {
		if (reduced) return;
		const interval = setInterval(() => setActiveIdx(i => (i + 1) % FEED.length), 2600);
		return () => clearInterval(interval);
	}, [reduced]);

	return (
		<div className="cxp-maint-panel">
			<div className="cxp-maint-panel-headrow">
				<div className="cxp-maint-panel-head">
					<motion.span
						className="cxp-maint-panel-live-dot"
						animate={reduced ? undefined : { scale: [1, 1.25, 1], opacity: [1, 0.6, 1] }}
						transition={{ duration: 1.8, repeat: Infinity }}
					/>
					Live operations
				</div>
				<div className="cxp-maint-panel-stat">
					<strong>{uptime.toFixed(1)}%</strong>
					<span>uptime · 30d</span>
				</div>
			</div>

			<div className="cxp-maint-panel-meter" aria-hidden>
				<motion.span
					className="cxp-maint-panel-meter-fill"
					initial={{ width: 0 }}
					animate={{ width: `${uptime}%` }}
					transition={{ duration: reduced ? 0 : 1.1, ease: 'easeOut' }}
				/>
			</div>

			<ul className="cxp-maint-panel-feed">
				{FEED.map((line, i) => {
					const on = i === activeIdx;
					return (
						<li key={line} className={on ? 'is-active' : ''}>
							{on ? (
								<motion.span
									className="cxp-maint-panel-feed-glow"
									layoutId="maint-feed-glow"
									transition={{ type: 'spring', stiffness: 400, damping: 32 }}
								/>
							) : null}
							<span className="cxp-maint-panel-feed-icon">
								<Wrench size={14} aria-hidden />
							</span>
							<span className="cxp-maint-panel-feed-text">{line}</span>
							{on ? <span className="cxp-maint-panel-feed-tag">Just now</span> : null}
						</li>
					);
				})}
			</ul>
		</div>
	);
}