import { useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

/**
 * Use MobileFlowShell + useMobileFlowStep only when an offering needs a multi-step
 * animated story (e.g. checkout → sync → done). For a single static or lightly
 * animated scene, render the mock UI directly—no rotating step labels.
 */

const screenMotion = {
	initial: { opacity: 0, x: 14 },
	animate: { opacity: 1, x: 0 },
	exit: { opacity: 0, x: -12 },
	transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
};

export function useMobileFlowStep(count: number, ms: number) {
	const reduced = useReducedMotion();
	const [step, setStep] = useState(0);
	const interval = reduced ? ms * 2.5 : ms;

	useEffect(() => {
		const t = window.setInterval(() => setStep(s => (s + 1) % count), interval);
		return () => window.clearInterval(t);
	}, [count, interval]);

	return step;
}

export function MobileFlowShell({
	step,
	labels,
	children,
}: {
	step: number;
	labels: string[];
	children: ReactNode;
}) {
	return (
		<div className="cxp-mob-flow">
			<div className="cxp-mob-flow-meta">
				<span className="cxp-mob-flow-label">{labels[step]}</span>
				<span className="cxp-mob-flow-count">
					{String(step + 1).padStart(2, '0')}/{String(labels.length).padStart(2, '0')}
				</span>
			</div>
			<div className="cxp-mob-flow-dots" aria-hidden>
				{labels.map((_, i) => (
					<span key={labels[i]} className={i === step ? 'on' : i < step ? 'done' : ''} />
				))}
			</div>
			<AnimatePresence mode="wait">
				<motion.div key={step} className="cxp-mob-flow-screen" {...screenMotion}>
					{children}
				</motion.div>
			</AnimatePresence>
		</div>
	);
}

export function MobProgress({ value }: { value: number }) {
	return (
		<div className="cxp-mob-progress" aria-hidden>
			<motion.span
				className="cxp-mob-progress-fill"
				animate={{ width: `${value}%` }}
				transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
			/>
		</div>
	);
}