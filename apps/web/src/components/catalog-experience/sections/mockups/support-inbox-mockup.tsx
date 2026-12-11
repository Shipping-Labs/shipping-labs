import { useCallback, useEffect, useState, type CSSProperties } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
	Building2,
	Check,
	Landmark,
	Loader2,
	MessageCircle,
	Mail,
	FileInput,
	ShoppingBag,
	Stethoscope,
	Workflow,
} from 'lucide-react';
import { ProblemPanelLayout } from '@/components/catalog-experience/sections/mockups/problem-panel-layout';
import {
	channelName,
	storyNeedsApproval,
	supportIndustries,
	type SupportChannel,
	type SupportStory,
} from '@/data/catalog/flagships/support-inbox-industries';
import { SupportLiveStatus } from '@/components/catalog-experience/sections/mockups/support-live-status';
import { SupportResolutionPanel } from '@/components/catalog-experience/sections/mockups/support-resolution-panel';

/** Slightly slower so visitors can read each workflow step */
const MS_INBOX = 2200;
const MS_FOCUS = 700;
const MS_STEP = 1150;
const MS_DONE_HOLD = 3400;
/** Extra time on Fintech approve screen so auto-send animation can finish */
const MS_DONE_APPROVE_EXTRA = 2800;

type Phase = 'inbox' | 'focus' | 'think' | 'done';

const industryVisuals: Record<string, { icon: typeof Landmark; accent: string }> = {
	fintech: { icon: Landmark, accent: '#7eb8ff' },
	realestate: { icon: Building2, accent: '#b8a4ff' },
	clinics: { icon: Stethoscope, accent: '#7ee8c7' },
	retail: { icon: ShoppingBag, accent: '#ffb87a' },
};

function ChannelIcon({ channel }: { channel: SupportChannel }) {
	const props = { size: 14, strokeWidth: 1.5 };
	if (channel === 'email') return <Mail {...props} />;
	if (channel === 'chat') return <MessageCircle {...props} />;
	return <FileInput {...props} />;
}

function ThinkRail({
	steps,
	thinkIndex,
	phase,
}: {
	steps: string[];
	thinkIndex: number;
	phase: Phase;
}) {
	const done = phase === 'done';
	const progress = done ? 100 : thinkIndex < 0 ? 0 : ((thinkIndex + 0.35) / steps.length) * 100;

	return (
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
				{steps.map((step, i) => {
					const complete = done || i < thinkIndex;
					const active = !done && i === thinkIndex;
					return (
						<li
							key={step}
							className={`cxp-support-think-step${complete ? ' is-complete' : ''}${active ? ' is-active' : ''}`}
						>
							<span className="cxp-support-step-num">{String(i + 1).padStart(2, '0')}</span>
							<span className="cxp-support-step-mark" aria-hidden>
								{complete ? <Check size={11} strokeWidth={2.5} /> : active ? <Loader2 size={11} className="cxp-spin" /> : null}
							</span>
							<span className="cxp-support-step-text">{step}</span>
						</li>
					);
				})}
			</ul>
		</div>
	);
}

export function SupportInboxMockup() {
	const reduced = useReducedMotion();
	const [industryId, setIndustryId] = useState(supportIndustries[0].id);
	const [storyMode, setStoryMode] = useState<'auto' | 'human'>('auto');
	const [phase, setPhase] = useState<Phase>(reduced ? 'done' : 'inbox');
	const [thinkIndex, setThinkIndex] = useState(reduced ? 99 : -1);
	const [approvalSent, setApprovalSent] = useState(false);

	const industry = supportIndustries.find(i => i.id === industryId) ?? supportIndustries[0];
	const story: SupportStory = storyMode === 'auto' ? industry.auto : industry.human;
	const focusRow = industry.rows.find(r => r.id === story.focusId);
	const visuals = industryVisuals[industry.id] ?? industryVisuals.fintech;

	const resetCycle = useCallback(() => {
		setThinkIndex(-1);
		setPhase('inbox');
	}, []);

	const pickIndustry = (id: string) => {
		setIndustryId(id);
		setStoryMode('auto');
		resetCycle();
	};

	const handleApprovalSent = useCallback(() => setApprovalSent(true), []);

	useEffect(() => {
		setApprovalSent(false);
	}, [phase, industryId, storyMode, story.focusId]);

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
			go(() => setPhase('focus'), MS_INBOX);
		} else if (phase === 'focus') {
			go(() => {
				setThinkIndex(0);
				setPhase('think');
			}, MS_FOCUS);
		} else if (phase === 'think') {
			if (thinkIndex < story.steps.length - 1) {
				go(() => setThinkIndex(i => i + 1), MS_STEP);
			} else {
				go(() => setPhase('done'), 650);
			}
		} else if (phase === 'done') {
			const approveHold =
				storyNeedsApproval(industryId, story) ? MS_DONE_HOLD + MS_DONE_APPROVE_EXTRA : MS_DONE_HOLD;
			go(() => {
				setStoryMode(m => (m === 'auto' ? 'human' : 'auto'));
				setThinkIndex(-1);
				setPhase('inbox');
			}, approveHold);
		}

		return () => {
			cancelled = true;
			clearTimeout(t);
		};
	}, [phase, thinkIndex, story, industryId, story.steps.length, reduced]);

	const focused = phase !== 'inbox';

	const needsApprovalNow = storyNeedsApproval(industryId, story);

	const statusLabel =
		phase === 'done'
			? story.resolution === 'escalate'
				? `With ${story.escalateTo ?? 'your team'}`
				: needsApprovalNow
					? approvalSent
						? 'Reply sent to customer'
						: 'Needs your approval to send'
					: 'Workflow finished — customer updated'
			: focused
				? 'Workflow running on one message'
				: 'Listening on email, chat & forms';

	const statusVariant =
		phase === 'done'
			? story.resolution === 'escalate'
				? 'warn'
				: needsApprovalNow
					? approvalSent
						? 'ok'
						: 'pending'
					: 'ok'
			: focused
				? 'run'
				: 'listen';

	return (
		<ProblemPanelLayout
			summary={
				<>
					An <span className="cxp-problem-hl cxp-problem-hl--accent">AI support workflow</span> picks up messages
					wherever they land, runs replies and follow-ups, and{' '}
					<span className="cxp-problem-hl">escalates</span> to the right people when a human must decide.
				</>
			}
		>
			<div
				className={`cxp-demo-surface cxp-demo-support${focused ? ' is-focused' : ''}${phase === 'done' ? ' is-done' : ''}`}
				style={{ '--cxp-tab-accent': visuals.accent } as CSSProperties}
			>
				<nav className="cxp-support-industries" aria-label="Example industries">
					{supportIndustries.map(ind => {
						const v = industryVisuals[ind.id];
						const Icon = v.icon;
						const on = ind.id === industryId;
						return (
							<button
								key={ind.id}
								type="button"
								className={on ? 'on' : undefined}
								onClick={() => pickIndustry(ind.id)}
							>
								<span className="cxp-support-tab-icon" style={on ? { color: v.accent } : undefined}>
									<Icon size={16} strokeWidth={1.5} />
								</span>
								<span className="cxp-support-tab-text">
									{ind.label}
									<span className="cxp-support-tab-hint">{ind.tabHint}</span>
								</span>
							</button>
						);
					})}
				</nav>

				<div className="cxp-demo-head cxp-demo-head--support">
					<p className="cxp-demo-head-title">{industry.inboxTitle}</p>
					<SupportLiveStatus variant={statusVariant} label={statusLabel} />
				</div>

				{!focused ? (
					<div className="cxp-support-channel-strip" aria-hidden>
						{(['email', 'chat', 'form'] as const).map(ch => (
							<span key={ch} className="cxp-support-channel-pill">
								{ch === 'email' ? <Mail size={12} /> : ch === 'chat' ? <MessageCircle size={12} /> : <FileInput size={12} />}
								{ch === 'email' ? 'Email' : ch === 'chat' ? 'Live chat' : 'Forms'}
								<span className="cxp-support-channel-pill-dot" />
							</span>
						))}
					</div>
				) : null}

				<div className="cxp-support-body">
					{!focused ? (
						<ul className="cxp-support-list">
							{industry.rows.map((row, i) => (
								<motion.li
									key={row.id}
									className="cxp-support-row"
									initial={{ opacity: 0, y: 6 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.35, delay: i * 0.06 }}
								>
									<span className="cxp-support-row-icon">
										<ChannelIcon channel={row.channel} />
									</span>
									<div className="cxp-support-row-main">
										<div className="cxp-support-row-top">
											<strong>{row.from}</strong>
											<span className="cxp-support-channel-badge">{channelName(row.channel)}</span>
											<span className="cxp-support-time">{row.time}</span>
										</div>
										<p className="cxp-support-subject">{row.subject}</p>
									</div>
								</motion.li>
							))}
						</ul>
					) : null}

					<AnimatePresence mode="wait">
						{focused && focusRow && phase !== 'done' ? (
							<motion.div
								key={`${industryId}-${story.focusId}-${storyMode}-work`}
								className="cxp-support-thread"
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								exit={{ opacity: 0, y: -6 }}
								transition={{ duration: 0.32 }}
							>
								<div className={`cxp-support-thread-card${phase === 'think' ? ' is-active' : ''}`}>
									<div className={`cxp-support-thread-head${phase === 'think' ? ' is-scanning' : ''}`}>
										<span className="cxp-support-thread-icon">
											<ChannelIcon channel={focusRow.channel} />
										</span>
										<div>
											<p className="cxp-support-thread-meta">
												{focusRow.from} · {channelName(focusRow.channel)} · {focusRow.time}
											</p>
											<p className="cxp-support-thread-subject">{focusRow.subject}</p>
											<p className="cxp-support-thread-preview">{focusRow.preview}</p>
										</div>
									</div>
								</div>

								{phase === 'focus' ? (
									<motion.div
										className="cxp-support-system-bubble"
										initial={{ opacity: 0, y: 6 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{ duration: 0.35 }}
									>
										<Workflow size={14} strokeWidth={1.5} aria-hidden />
										<span>Adding this thread to your support workflow…</span>
									</motion.div>
								) : null}

								{phase === 'think' ? <ThinkRail steps={story.steps} thinkIndex={thinkIndex} phase={phase} /> : null}
							</motion.div>
						) : null}
						{focused && focusRow && phase === 'done' ? (
							<motion.div
								key={`${industryId}-${story.focusId}-${storyMode}-done`}
								className="cxp-support-resolution-wrap"
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								exit={{ opacity: 0 }}
								transition={{ duration: 0.28 }}
							>
								<SupportResolutionPanel
									industryId={industryId}
									story={story}
									accent={visuals.accent}
									customerLine={`${focusRow.from} · ${focusRow.subject}`}
									customerPreview={focusRow.preview}
									onApprovalSent={handleApprovalSent}
								/>
							</motion.div>
						) : null}
					</AnimatePresence>
				</div>
			</div>
		</ProblemPanelLayout>
	);
}