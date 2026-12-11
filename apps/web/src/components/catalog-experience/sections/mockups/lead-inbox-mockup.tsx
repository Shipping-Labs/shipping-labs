import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Loader2, UserRound, Workflow } from 'lucide-react';
import { ProblemPanelLayout } from '@/components/catalog-experience/sections/mockups/problem-panel-layout';

const workflowSteps = ['Read submission', 'Score fit', 'Create deal & assign rep'];

const MS_START = 850;
const MS_STEP = 1050;
const MS_DONE = 3000;

type Phase = 'inbox' | 'think' | 'done';

export function LeadInboxMockup() {
	const reduced = useReducedMotion();
	const [phase, setPhase] = useState<Phase>(reduced ? 'done' : 'inbox');
	const [thinkIndex, setThinkIndex] = useState(reduced ? workflowSteps.length : -1);

	useEffect(() => {
		if (reduced) return;

		let t: ReturnType<typeof setTimeout>;
		let cancelled = false;
		const go = (fn: () => void, ms: number) => {
			t = setTimeout(() => {
				if (!cancelled) fn();
			}, ms);
		};

		if (phase === 'inbox') {
			go(() => {
				setThinkIndex(0);
				setPhase('think');
			}, MS_START);
		} else if (phase === 'think') {
			if (thinkIndex < workflowSteps.length - 1) {
				go(() => setThinkIndex(i => i + 1), MS_STEP);
			} else {
				go(() => setPhase('done'), 600);
			}
		} else {
			go(() => {
				setThinkIndex(-1);
				setPhase('inbox');
			}, MS_DONE);
		}

		return () => {
			cancelled = true;
			clearTimeout(t);
		};
	}, [phase, thinkIndex, reduced]);

	const done = phase === 'done';
	const progress = done ? 100 : thinkIndex < 0 ? 0 : ((thinkIndex + 0.35) / workflowSteps.length) * 100;

	return (
		<ProblemPanelLayout
			summary={
				<>
					Quote requests land once; AI{' '}
					<span className="cxp-problem-hl cxp-problem-hl--accent">scores fit and files the deal</span> in your CRM with
					what they asked for—<span className="cxp-problem-hl">not a messy forward</span>.
				</>
			}
		>
			<div className={`cxp-demo-surface cxp-demo-leads${done ? ' is-done' : ''}`}>
				<div className="cxp-demo-head">
					<span className="cxp-demo-head-title">Inbound today</span>
					<span className={`cxp-demo-head-status${phase !== 'inbox' ? ' is-live' : ''}${done ? ' is-ok' : ''}`}>
						{done ? 'Routed to sales' : phase === 'think' ? 'Qualifying…' : '1 new form'}
					</span>
				</div>

				<div className="cxp-lead-card">
					<p className="cxp-lead-card-kicker">Website · Get a quote</p>
					<p className="cxp-lead-card-title">Riverside Dental</p>
					<ul className="cxp-lead-card-meta">
						<li>12 chairs · multi-location</li>
						<li>Wants online booking + reminders</li>
						<li>Budget band: mid-market</li>
					</ul>
					{done ? (
						<motion.div
							className="cxp-lead-route"
							initial={{ opacity: 0, y: 5 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.35 }}
						>
							<span className="cxp-lead-score">High fit</span>
							<span className="cxp-lead-assign">
								<UserRound size={13} strokeWidth={1.5} />
								Deal assigned · Alex (West)
							</span>
						</motion.div>
					) : null}
				</div>

				<div className="cxp-support-think-card">
					<p className="cxp-support-think-label">
						<Workflow size={13} strokeWidth={1.5} />
						AI workflow steps
					</p>
					<div className="cxp-support-think-track" aria-hidden>
						<motion.div
							className="cxp-support-think-fill"
							initial={false}
							animate={{ width: `${progress}%` }}
							transition={{ duration: 0.65, ease: 'easeOut' }}
						/>
					</div>
					<ul className="cxp-support-think-steps">
						{workflowSteps.map((step, i) => {
							const complete = done || i < thinkIndex;
							const active = !done && i === thinkIndex;
							return (
								<li
									key={step}
									className={`cxp-support-think-step${complete ? ' is-complete' : ''}${active ? ' is-active' : ''}`}
								>
									<span className="cxp-support-step-num">{String(i + 1).padStart(2, '0')}</span>
									<span className="cxp-support-step-mark" aria-hidden>
										{complete ? (
											<Check size={11} strokeWidth={2.5} />
										) : active ? (
											<Loader2 size={11} className="cxp-spin" />
										) : null}
									</span>
									<span className="cxp-support-step-text">{step}</span>
								</li>
							);
						})}
					</ul>
				</div>
			</div>
		</ProblemPanelLayout>
	);
}