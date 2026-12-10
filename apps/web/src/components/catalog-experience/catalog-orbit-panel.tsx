import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BrainCircuit, Sparkles, Workflow } from 'lucide-react';
import { LogoMark } from '@/components/brand';

const steps = ['QUERY', 'EMBED', 'RETRIEVE', 'REASON', 'ANSWER'] as const;

const slides = [
	{ label: 'Signal check', detail: 'Is there a metric?', icon: Sparkles },
	{ label: 'Data path', detail: 'Access + quality', icon: Workflow },
	{ label: 'Model fit', detail: 'Right-sized, not hype', icon: BrainCircuit },
] as const;

/** Homepage HeroSystem-inspired panel — separate markup/classes from `/`. */
export function CatalogOrbitPanel() {
	const reduced = useReducedMotion();
	const [index, setIndex] = useState(0);
	const [step, setStep] = useState(0);

	useEffect(() => {
		if (reduced) return;
		const a = setInterval(() => setIndex(i => (i + 1) % slides.length), 3200);
		const b = setInterval(() => setStep(s => (s + 1) % steps.length), 1400);
		return () => {
			clearInterval(a);
			clearInterval(b);
		};
	}, [reduced]);

	const slide = slides[index];
	const Icon = slide.icon;

	return (
		<div className="cxp-orbit" aria-label="AI delivery pipeline preview">
			<div className="cxp-orbit-top">
				<span>SHIPPING LABS / AI PIPELINE</span>
				<span>SAMPLE RUN</span>
			</div>
			<div className="cxp-orbit-stage">
				<div className="orbit-grid" aria-hidden="true" />
				<div className="orbit-core" style={{ width: 120, animation: 'none' }}>
					<LogoMark size={48} />
				</div>
				<AnimatePresence mode="wait">
					<motion.div
						key={index}
						className="orbit-callout callout-tr"
						style={{ width: 200, position: 'absolute', top: 48, right: 24 }}
						initial={{ opacity: 0, y: 10 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -8 }}
						transition={{ duration: 0.35 }}
					>
						<span className="callout-code">0{index + 1} / CHECK</span>
						<div className="callout-body">
							<Icon size={16} strokeWidth={1.5} />
							<div>
								<strong>{slide.label}</strong>
								<p>{slide.detail}</p>
							</div>
						</div>
					</motion.div>
				</AnimatePresence>
			</div>
			<div className="cxp-pipeline" aria-hidden="true">
				{steps.map((label, i) => (
					<span key={label} className={i === step ? 'on' : undefined}>
						{label}
					</span>
				))}
			</div>
		</div>
	);
}