import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { CheckCircle2, FileText, MessageSquare, Search } from 'lucide-react';
import { LogoMark } from '@/components/brand';

const phases = [
	{
		key: 'question',
		short: 'Question',
		label: 'Example · A customer question arrives',
		icon: MessageSquare,
		body: '“Can we approve this renewal discount?”',
		detail: 'Lands in your team’s queue — not a black box.',
	},
	{
		key: 'search',
		short: 'Find',
		label: 'Example · Your approved material is searched',
		icon: Search,
		body: 'Policy, pricing, and past approvals',
		detail: 'Only sources you allow.',
	},
	{
		key: 'draft',
		short: 'Draft',
		label: 'Example · A reply is drafted for review',
		icon: FileText,
		body: 'Suggested answer with sources attached',
		detail: 'Nothing is sent without a person.',
	},
	{
		key: 'approve',
		short: 'Approve',
		label: 'Example · Someone approves and sends',
		icon: CheckCircle2,
		body: 'Manager tweaks one line, then hits send',
		detail: 'Full record kept for audit.',
	},
] as const;

export function HeroProductScene() {
	const reduced = useReducedMotion();
	const [index, setIndex] = useState(0);

	useEffect(() => {
		if (reduced) return;
		const id = setInterval(() => setIndex(i => (i + 1) % phases.length), 3200);
		return () => clearInterval(id);
	}, [reduced]);

	const phase = phases[index];
	const Icon = phase.icon;

	return (
		<div className="cxp-hero-panel" aria-live="polite">
			<div className="cxp-hero-panel-chrome">
				<span>Example · How it works in your business</span>
				<span>
					{index + 1} / {phases.length}
				</span>
			</div>
			<div className="cxp-hero-panel-body">
				<ul className="cxp-hero-steps" aria-label="Workflow steps">
					{phases.map((p, i) => (
						<li key={p.key} className={i === index ? 'on' : undefined}>
							<button type="button" onClick={() => setIndex(i)} aria-current={i === index}>
								<span>{String(i + 1).padStart(2, '0')}</span>
								{p.short}
							</button>
						</li>
					))}
				</ul>
				<div className="cxp-hero-stage">
					<div className="cxp-hero-stage-grid" aria-hidden />
					<div className="cxp-hero-stage-glow" aria-hidden />
					<div className="cxp-hero-core" aria-hidden>
						<LogoMark size={40} />
					</div>
					<AnimatePresence mode="wait">
						<motion.article
							key={phase.key}
							className="cxp-hero-card"
							initial={{ opacity: 0, x: 12 }}
							animate={{ opacity: 1, x: 0 }}
							exit={{ opacity: 0, x: -10 }}
							transition={{ duration: 0.35 }}
						>
							<p className="cxp-hero-card-kicker">{phase.label}</p>
							<div className="cxp-hero-card-main">
								<div className="cxp-hero-card-icon">
									<Icon size={24} strokeWidth={1.5} />
								</div>
								<div>
									<h3>{phase.body}</h3>
									<p>{phase.detail}</p>
								</div>
							</div>
						</motion.article>
					</AnimatePresence>
				</div>
			</div>
		</div>
	);
}