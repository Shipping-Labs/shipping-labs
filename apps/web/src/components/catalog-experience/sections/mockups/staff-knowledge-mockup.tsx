import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen, Check, Hash, Loader2, Workflow } from 'lucide-react';
import { ProblemPanelLayout } from '@/components/catalog-experience/sections/mockups/problem-panel-layout';

const workflowSteps = ['Search team docs', 'Match policy', 'Reply with source'];

const MS_START = 900;
const MS_STEP = 1100;
const MS_DONE = 3200;

type Phase = 'question' | 'think' | 'done';

export function StaffKnowledgeMockup() {
	const reduced = useReducedMotion();
	const [phase, setPhase] = useState<Phase>(reduced ? 'done' : 'question');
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

		if (phase === 'question') {
			go(() => {
				setThinkIndex(0);
				setPhase('think');
			}, MS_START);
		} else if (phase === 'think') {
			if (thinkIndex < workflowSteps.length - 1) {
				go(() => setThinkIndex(i => i + 1), MS_STEP);
			} else {
				go(() => setPhase('done'), 650);
			}
		} else {
			go(() => {
				setThinkIndex(-1);
				setPhase('question');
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
					Questions in <span className="cxp-problem-hl">team chat</span> get answers from your{' '}
					<span className="cxp-problem-hl cxp-problem-hl--accent">handbooks and SOPs</span>—with the doc linked, not
					guessed.
				</>
			}
		>
			<div className={`cxp-demo-surface cxp-demo-staff${done ? ' is-done' : ''}`}>
				<div className="cxp-demo-head">
					<span className="cxp-demo-head-title">Internal questions</span>
					<span className={`cxp-demo-head-status${phase !== 'question' ? ' is-live' : ''}${done ? ' is-ok' : ''}`}>
						{done ? 'Answered in channel' : phase === 'think' ? 'Looking up policy…' : 'New question'}
					</span>
				</div>

				<div className="cxp-staff-channel">
					<Hash size={14} strokeWidth={1.5} />
					<span># ops-team</span>
				</div>

				<div className="cxp-staff-thread">
					<div className="cxp-staff-bubble cxp-staff-bubble--user">
						<p className="cxp-staff-who">Jordan · Ops · 10:14</p>
						<p>Do unused PTO days roll into next year for part-time staff?</p>
					</div>

					{done ? (
						<motion.div
							className="cxp-staff-bubble cxp-staff-bubble--bot"
							initial={{ opacity: 0, y: 6 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.35 }}
						>
							<p className="cxp-staff-who">Policy bot · reply</p>
							<p>
								Part-time staff can carry up to <strong>5 days</strong> if they were hired before July 1. Request
								manager sign-off by 15 Dec.
							</p>
							<p className="cxp-staff-source">
								<BookOpen size={12} strokeWidth={1.5} />
								Employee handbook · §4.2 PTO carryover
							</p>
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