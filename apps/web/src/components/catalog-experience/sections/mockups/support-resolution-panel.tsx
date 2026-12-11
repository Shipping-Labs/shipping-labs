import { useEffect, useState, type CSSProperties } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, ShieldAlert, Sparkles, UserRound } from 'lucide-react';
import type { SupportStory } from '@/data/catalog/flagships/support-inbox-industries';
import { storyNeedsApproval } from '@/data/catalog/flagships/support-inbox-industries';

const MS_APPROVE_WAIT = 950;
const MS_APPROVE_PRESS = 300;

type ApproveVisual = 'ready' | 'press' | 'sent';

function ResolutionThreadChip({ customerLine, preview }: { customerLine: string; preview?: string }) {
	return (
		<div className="cxp-resolution-thread-chip">
			<p className="cxp-resolution-thread-label">Customer thread</p>
			<p className="cxp-resolution-thread-title">{customerLine}</p>
			{preview ? <p className="cxp-resolution-thread-preview">{preview}</p> : null}
		</div>
	);
}

function ResolutionTiles({ points, accent, stagger }: { points: string[]; accent?: string; stagger?: boolean }) {
	const reduced = useReducedMotion();
	return (
		<ul className="cxp-resolution-tiles" style={accent ? ({ '--cxp-tab-accent': accent } as CSSProperties) : undefined}>
			{points.map((point, i) => (
				<motion.li
					key={point}
					className="cxp-resolution-tile"
					initial={stagger && !reduced ? { opacity: 0, y: 8 } : false}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.35, delay: stagger && !reduced ? 0.12 * i + 0.08 : 0 }}
				>
					<span className="cxp-resolution-tile-mark" aria-hidden>
						<Check size={12} strokeWidth={2.5} />
					</span>
					<span>{point}</span>
				</motion.li>
			))}
		</ul>
	);
}

export function SupportResolutionPanel({
	industryId,
	story,
	accent,
	customerLine,
	customerPreview,
	onApprovalSent,
}: {
	industryId: string;
	story: SupportStory;
	accent: string;
	customerLine: string;
	customerPreview?: string;
	onApprovalSent?: () => void;
}) {
	const reduced = useReducedMotion();
	const needsApproval = storyNeedsApproval(industryId, story);
	const [approveVisual, setApproveVisual] = useState<ApproveVisual>(reduced ? 'sent' : 'ready');

	useEffect(() => {
		if (!needsApproval || story.resolution !== 'approve') return;
		if (reduced) {
			setApproveVisual('sent');
			onApprovalSent?.();
			return;
		}

		setApproveVisual('ready');
		let tPress: ReturnType<typeof setTimeout>;
		let tSent: ReturnType<typeof setTimeout>;

		tPress = setTimeout(() => setApproveVisual('press'), MS_APPROVE_WAIT);
		tSent = setTimeout(() => {
			setApproveVisual('sent');
			onApprovalSent?.();
		}, MS_APPROVE_WAIT + MS_APPROVE_PRESS);

		return () => {
			clearTimeout(tPress);
			clearTimeout(tSent);
		};
	}, [needsApproval, story.resolution, story.focusId, reduced, onApprovalSent]);

	const cardMotion = {
		initial: { opacity: 0, y: 12, scale: 0.98 },
		animate: { opacity: 1, y: 0, scale: 1 },
		transition: { duration: 0.42, ease: 'easeOut' as const },
	};

	if (story.resolution === 'approve' && needsApproval) {
		const sent = approveVisual === 'sent';
		return (
			<motion.div
				className={`cxp-resolution-card cxp-resolution--approve${sent ? ' is-sent' : ''}`}
				style={{ '--cxp-tab-accent': accent } as CSSProperties}
				{...cardMotion}
			>
				<div className="cxp-resolution-hero cxp-resolution-hero--warn">
					<span className="cxp-resolution-hero-icon" aria-hidden>
						<ShieldAlert size={20} strokeWidth={1.5} />
					</span>
					<div>
						<p className="cxp-resolution-eyebrow">Compliance · money out</p>
						<h4 className="cxp-resolution-title">{story.outcomeTitle}</h4>
					</div>
				</div>
				<ResolutionThreadChip customerLine={customerLine} preview={customerPreview} />
				{story.draftPreview ? (
					<blockquote className="cxp-resolution-draft-bubble">{story.draftPreview}</blockquote>
				) : null}
				<ResolutionTiles points={story.resolutionPoints} stagger />
				<motion.button
					type="button"
					className={`cxp-resolution-cta${approveVisual === 'ready' ? ' cxp-resolution-cta--pulse' : ''}${
						sent ? ' cxp-resolution-cta--sent' : ''
					}${approveVisual === 'press' ? ' cxp-resolution-cta--press' : ''}`}
					animate={approveVisual === 'press' ? { scale: 0.96 } : { scale: 1 }}
					transition={{ duration: 0.15 }}
					onClick={() => {
						if (sent || approveVisual === 'press') return;
						setApproveVisual('press');
						setTimeout(() => {
							setApproveVisual('sent');
							onApprovalSent?.();
						}, MS_APPROVE_PRESS);
					}}
				>
					{sent ? (
						<>
							<Check size={16} strokeWidth={2.5} /> Sent to customer
						</>
					) : (
						<>
							Approve & send <ArrowUpRight size={16} />
						</>
					)}
				</motion.button>
				<p className="cxp-resolution-foot">{story.outcomeHint}</p>
			</motion.div>
		);
	}

	if (story.resolution === 'escalate') {
		return (
			<motion.div
				className="cxp-resolution-card cxp-resolution--escalate"
				style={{ '--cxp-tab-accent': accent } as CSSProperties}
				{...cardMotion}
			>
				<div className="cxp-resolution-hero cxp-resolution-hero--escalate">
					<span className="cxp-resolution-hero-icon" aria-hidden>
						<UserRound size={20} strokeWidth={1.5} />
					</span>
					<div>
						<p className="cxp-resolution-eyebrow cxp-resolution-eyebrow--warn">Escalated workflow</p>
						<h4 className="cxp-resolution-title">{story.outcomeTitle}</h4>
					</div>
				</div>
				<div className="cxp-resolution-assignee">
					<span className="cxp-resolution-assignee-avatar" aria-hidden>
						<UserRound size={14} />
					</span>
					<p>
						Assigned to <strong>{story.escalateTo}</strong>
					</p>
				</div>
				<ResolutionThreadChip customerLine={customerLine} preview={customerPreview} />
				<ResolutionTiles points={story.resolutionPoints} accent={accent} stagger />
				<p className="cxp-resolution-foot">{story.outcomeHint}</p>
			</motion.div>
		);
	}

	return (
		<motion.div
			className="cxp-resolution-card cxp-resolution--completed"
			style={{ '--cxp-tab-accent': accent } as CSSProperties}
			{...cardMotion}
		>
			<div className="cxp-resolution-hero cxp-resolution-hero--ok">
				<span className="cxp-resolution-hero-icon cxp-resolution-hero-icon--pulse" aria-hidden>
					<Sparkles size={20} strokeWidth={1.5} />
				</span>
				<div>
					<p className="cxp-resolution-eyebrow cxp-resolution-eyebrow--ok">Workflow complete</p>
					<h4 className="cxp-resolution-title">{story.outcomeTitle}</h4>
				</div>
			</div>
			<ResolutionThreadChip customerLine={customerLine} preview={customerPreview} />
			<ResolutionTiles points={story.resolutionPoints} accent={accent} stagger />
			<p className="cxp-resolution-foot">{story.outcomeHint}</p>
		</motion.div>
	);
}