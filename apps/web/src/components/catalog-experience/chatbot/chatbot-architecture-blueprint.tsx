import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const LAYERS = [
	{
		id: 'channels',
		title: 'Channels',
		detail: 'Web widget, WhatsApp, in-app — one ingress layer.',
	},
	{
		id: 'orchestration',
		title: 'Orchestration',
		detail: 'Intent routing, session state, handoff rules.',
	},
	{
		id: 'llm',
		title: 'LLM & guardrails',
		detail: 'Model boundary, blocked topics, citation policy.',
	},
	{
		id: 'knowledge',
		title: 'Knowledge & data',
		detail: 'Vector index, approved sources, row-level access.',
	},
	{
		id: 'integrations',
		title: 'Integrations',
		detail: 'Helpdesk, CRM, webhooks your ops already use.',
	},
	{
		id: 'observability',
		title: 'Observability',
		detail: 'Logs, latency, cost — and a documented failover path.',
	},
] as const;

export function ChatbotArchitectureBlueprint() {
	const reduced = useReducedMotion();
	const [active, setActive] = useState(0);

	useEffect(() => {
		if (reduced) return;
		const t = setInterval(() => setActive(i => (i + 1) % LAYERS.length), 2200);
		return () => clearInterval(t);
	}, [reduced]);

	const layer = LAYERS[active];
	const progress = ((active + 1) / LAYERS.length) * 100;

	return (
		<div className="cxp-arch-blueprint">
			<div className="cxp-arch-blueprint-head">
				<span className="cxp-arch-blueprint-kicker">Architecture blueprint</span>
				<span className="cxp-arch-blueprint-version">v1 · sign-off ready</span>
			</div>
			<div className="cxp-arch-blueprint-meter" aria-hidden>
				<motion.span
					className="cxp-arch-blueprint-meter-fill"
					animate={{ width: `${progress}%` }}
					transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
				/>
			</div>

			<ul className="cxp-arch-blueprint-layers">
				{LAYERS.map((item, i) => {
					const on = i === active;
					const done = i < active;
					const pending = !on && !done;
					return (
						<li
							key={item.id}
							className={`cxp-arch-blueprint-layer${on ? ' is-active' : ''}${done ? ' is-done' : ''}${pending ? ' is-pending' : ''}`}
						>
							{on ? (
								<motion.span
									className="cxp-arch-blueprint-layer-glow"
									layoutId="arch-layer-glow"
									transition={{ type: 'spring', stiffness: 420, damping: 34 }}
								/>
							) : null}
							<span className="cxp-arch-blueprint-index">{String(i + 1).padStart(2, '0')}</span>
							<div className="cxp-arch-blueprint-layer-copy">
								<strong>{item.title}</strong>
								{on ? <p>{item.detail}</p> : null}
							</div>
						</li>
					);
				})}
			</ul>

			<motion.div
				className="cxp-arch-blueprint-foot"
				key={layer.id}
				initial={{ opacity: 0, y: 6 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.28 }}
			>
				<span className="cxp-arch-blueprint-foot-label">Design focus</span>
				<span>{layer.detail}</span>
			</motion.div>
		</div>
	);
}