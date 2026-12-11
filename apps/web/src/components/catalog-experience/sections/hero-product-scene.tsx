import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';

const steps = [
	{ id: 'in', label: 'Something lands' },
	{ id: 'match', label: 'Matched to your process' },
	{ id: 'run', label: 'Handled automatically' },
	{ id: 'out', label: 'Recorded in your tools' },
] as const;

const STEP_MS = 1050;
const HOLD_ALL_MS = 1000;

export function HeroProductScene() {
	const reduced = useReducedMotion();
	/** 0–3: node i is active; 4: all nodes complete, then reset */
	const [progress, setProgress] = useState(reduced ? 4 : 0);

	useEffect(() => {
		if (reduced) return;

		let t: ReturnType<typeof setTimeout>;
		let p = 0;

		const tick = () => {
			setProgress(p);
			if (p >= 4) {
				p = 0;
				t = setTimeout(tick, HOLD_ALL_MS);
				return;
			}
			p += 1;
			t = setTimeout(tick, p === 4 ? HOLD_ALL_MS : STEP_MS);
		};

		t = setTimeout(tick, STEP_MS);
		return () => clearTimeout(t);
	}, [reduced]);

	const flowProgress = Math.min(progress, steps.length) / steps.length;

	return (
		<div className="cxp-hero-pipeline" aria-hidden>
			<p className="cxp-hero-pipeline-eyebrow">Automated operations</p>

			<div className="cxp-hero-pipeline-stage">
				<svg className="cxp-hero-pipeline-svg" viewBox="0 0 440 120" preserveAspectRatio="xMidYMid meet">
					<defs>
						<linearGradient id="cxp-pipe-grad" x1="0%" y1="0%" x2="100%" y2="0%">
							<stop offset="0%" stopColor="#5b6cff" stopOpacity="0.25" />
							<stop offset="50%" stopColor="#22d3ee" stopOpacity="0.9" />
							<stop offset="100%" stopColor="#5b6cff" stopOpacity="0.35" />
						</linearGradient>
					</defs>
					<path className="cxp-hero-pipeline-track" d="M 52 60 H 388" pathLength={100} />
					<motion.path
						className="cxp-hero-pipeline-flow"
						d="M 52 60 H 388"
						pathLength={100}
						initial={false}
						animate={{ pathLength: 0.08 + flowProgress * 0.92 }}
						transition={{ duration: 0.5, ease: 'easeOut' }}
					/>
					{!reduced && progress < 4 ? (
						<motion.circle
							className="cxp-hero-pipeline-pulse"
							r="4"
							cy={60}
							initial={false}
							animate={{ cx: 52 + flowProgress * 336 }}
							transition={{ duration: 0.5, ease: 'easeOut' }}
						/>
					) : null}
				</svg>

				<ol className="cxp-hero-pipeline-steps">
					{steps.map((step, i) => {
						const done = progress > i || progress === 4;
						const active = progress === i && progress < 4;
						return (
							<li
								key={step.id}
								className={`cxp-hero-pipeline-node${done ? ' is-done' : ''}${active ? ' is-active' : ''}`}
							>
								<span className="cxp-hero-pipeline-node-cap">
									{done ? <Check size={14} strokeWidth={2.5} /> : <span className="cxp-hero-pipeline-node-num">{i + 1}</span>}
								</span>
								<span className="cxp-hero-pipeline-node-label">{step.label}</span>
							</li>
						);
					})}
				</ol>
			</div>

			<p className="cxp-hero-pipeline-caption">
				Repeating work moves through your process—not copied by hand at each step.
			</p>
		</div>
	);
}