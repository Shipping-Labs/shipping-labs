import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Circle } from 'lucide-react';

const PIPELINE = [
	{
		id: 'staging',
		title: 'Staging pilot',
		detail: 'Scripts from real tickets on pre-prod traffic.',
	},
	{
		id: 'safety',
		title: 'Safety & permissions',
		detail: 'Injection tests, blocked topics, row-level access.',
	},
	{
		id: 'quality',
		title: 'Quality & consistency',
		detail: 'Hallucination sampling and handoff paths.',
	},
	{
		id: 'deploy',
		title: 'Production deploy',
		detail: 'Monitoring hooks, rollback, and go-live sign-off.',
	},
] as const;

export function ChatbotTestingHub() {
	const reduced = useReducedMotion();
	const [active, setActive] = useState(0);

	useEffect(() => {
		if (reduced) return;
		const t = setInterval(() => setActive(i => (i + 1) % PIPELINE.length), 2400);
		return () => clearInterval(t);
	}, [reduced]);

	const step = PIPELINE[active];
	const doneThrough = active === 0 ? -1 : active - 1;
	const progress = ((active + 1) / PIPELINE.length) * 100;

	return (
		<div className="cxp-deploy-pipeline">
			<div className="cxp-deploy-pipeline-head">
				<span className="cxp-deploy-pipeline-kicker">Release gate</span>
				<span className="cxp-deploy-pipeline-meter" aria-hidden>
					<span className="cxp-deploy-pipeline-meter-fill" style={{ width: `${progress}%` }} />
				</span>
			</div>

			<ol className="cxp-deploy-pipeline-steps">
				{PIPELINE.map((item, i) => {
					const state =
						i <= doneThrough ? 'done' : i === active ? 'active' : 'pending';
					return (
						<li key={item.id} className={`cxp-deploy-pipeline-step is-${state}`}>
							<span className="cxp-deploy-pipeline-rail" aria-hidden>
								{i < PIPELINE.length - 1 ? <span className="cxp-deploy-pipeline-rail-line" /> : null}
							</span>
							<span className="cxp-deploy-pipeline-marker" aria-hidden>
								{state === 'done' ? (
									<Check size={14} strokeWidth={2.5} />
								) : (
									<Circle size={8} strokeWidth={2} fill="currentColor" />
								)}
							</span>
							<div className="cxp-deploy-pipeline-copy">
								<strong>{item.title}</strong>
								{state === 'active' ? <p>{item.detail}</p> : null}
							</div>
						</li>
					);
				})}
			</ol>

			<motion.div
				className="cxp-deploy-pipeline-banner"
				key={step.id}
				initial={{ opacity: 0, y: 6 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.3 }}
			>
				<span className="cxp-deploy-pipeline-banner-label">In progress</span>
				<span>{step.detail}</span>
			</motion.div>
		</div>
	);
}