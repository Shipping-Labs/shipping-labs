import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { FileText, MessageSquare, Search, UserCheck } from 'lucide-react';

const phases = [
	{
		key: 'question',
		label: 'Example · Question arrives',
		icon: MessageSquare,
		body: '“Can we approve this renewal discount?”',
		detail: 'Support queue · Acme Corp',
	},
	{
		key: 'search',
		label: 'Example · Your material is searched',
		icon: Search,
		body: 'Policy doc + past approvals',
		detail: 'Only sources you allow',
	},
	{
		key: 'draft',
		label: 'Example · Draft prepared',
		icon: FileText,
		body: 'Suggested reply with links cited',
		detail: 'Nothing sends automatically',
	},
	{
		key: 'approve',
		label: 'Example · Person approves',
		icon: UserCheck,
		body: 'Manager edits one line, then sends',
		detail: 'Audit trail kept',
	},
] as const;

export function HeroProductScene() {
	const reduced = useReducedMotion();
	const [index, setIndex] = useState(0);

	useEffect(() => {
		if (reduced) return;
		const id = setInterval(() => setIndex(i => (i + 1) % phases.length), 2800);
		return () => clearInterval(id);
	}, [reduced]);

	const phase = phases[index];
	const Icon = phase.icon;

	return (
		<div className="cxp-product-scene" aria-live="polite">
			<div className="cxp-product-chrome">
				<span>Example workflow</span>
				<span>
					Step {index + 1} / {phases.length}
				</span>
			</div>
			<div className="cxp-product-stage">
				<AnimatePresence mode="wait">
					<motion.div
						key={phase.key}
						className="cxp-product-card"
						initial={{ opacity: 0, y: 12 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -8 }}
						transition={{ duration: 0.35 }}
					>
						<p className="cxp-product-kicker">{phase.label}</p>
						<div className="cxp-product-row">
							<Icon size={22} strokeWidth={1.5} aria-hidden />
							<div>
								<strong>{phase.body}</strong>
								<p>{phase.detail}</p>
							</div>
						</div>
					</motion.div>
				</AnimatePresence>
				<div className="cxp-product-dots" aria-hidden>
					{phases.map((p, i) => (
						<span key={p.key} className={i === index ? 'on' : undefined} />
					))}
				</div>
			</div>
		</div>
	);
}