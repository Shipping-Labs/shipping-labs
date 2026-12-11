import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { ProblemPanelLayout } from '@/components/catalog-experience/sections/mockups/problem-panel-layout';

const docLines = [
	{ id: 0, text: 'Office chairs (4)', amount: '$1,240' },
	{ id: 1, text: 'Desk mats (4)', amount: '$320' },
	{ id: 2, text: 'Delivery & setup', amount: '$85' },
];

const bookRows = [
	{ item: 'Office chairs', qty: '4', amount: '$1,240', category: 'Office' },
	{ item: 'Desk mats', qty: '4', amount: '$320', category: 'Office' },
	{ item: 'Delivery & setup', qty: '1', amount: '$85', category: 'General' },
];

const ROW_MS = 850;
const APPROVE_DELAY_MS = 700;
const APPROVED_HOLD_MS = 2200;
type Phase = 'copy' | 'ready' | 'press' | 'approved';

export function InvoiceCaptureMockup() {
	const reduced = useReducedMotion();
	const [rowCount, setRowCount] = useState(reduced ? bookRows.length : 0);
	const [pulseRow, setPulseRow] = useState(0);
	const [phase, setPhase] = useState<Phase>(reduced ? 'approved' : 'copy');

	useEffect(() => {
		if (reduced) return;

		let t: ReturnType<typeof setTimeout>;
		let cancelled = false;

		const schedule = (fn: () => void, ms: number) => {
			t = setTimeout(() => {
				if (!cancelled) fn();
			}, ms);
		};

		if (phase === 'copy') {
			if (rowCount < bookRows.length) {
				schedule(() => {
					const next = rowCount + 1;
					setRowCount(next);
					setPulseRow(next - 1);
				}, ROW_MS);
			} else {
				schedule(() => setPhase('ready'), 400);
			}
		}

		if (phase === 'ready') {
			schedule(() => setPhase('press'), APPROVE_DELAY_MS);
		}

		if (phase === 'press') {
			schedule(() => setPhase('approved'), 320);
		}

		if (phase === 'approved') {
			schedule(() => {
				setRowCount(0);
				setPulseRow(0);
				setPhase('copy');
			}, APPROVED_HOLD_MS);
		}

		return () => {
			cancelled = true;
			clearTimeout(t);
		};
	}, [phase, rowCount, reduced]);

	const filled = rowCount >= bookRows.length;
	const showApprove = phase === 'ready' || phase === 'press' || phase === 'approved';
	const approved = phase === 'approved';
	const buttonPulse = phase === 'ready' || phase === 'press';

	const handleApprove = () => {
		if (!filled || approved || phase === 'press') return;
		setPhase('press');
	};

	const statusLabel = approved ? 'Paid' : filled ? 'Ready for you' : 'Copying lines…';

	return (
		<ProblemPanelLayout
			summary={
				<>
					Each line from the bill{' '}
					<span className="cxp-problem-hl cxp-problem-hl--accent">shows up in your books</span>
					—your team <span className="cxp-problem-hl">approves</span> instead of retyping.
				</>
			}
		>
			<div className={`cxp-demo-surface cxp-demo-invoice${approved ? ' is-approved' : ''}`}>
				<div className="cxp-demo-head">
					<span className="cxp-demo-head-title">Bills waiting today</span>
					<span className={`cxp-demo-head-status${filled ? ' is-live' : ''}${approved ? ' is-ok' : ''}`}>{statusLabel}</span>
				</div>

				<div className="cxp-invoice-cols">
					<section className="cxp-invoice-col">
						<p className="cxp-demo-col-label">From the supplier</p>
						<strong className="cxp-invoice-doc-vendor">Acme Supplies</strong>
						<span className="cxp-invoice-doc-meta">12 Nov · $1,645 total</span>
						<ul className="cxp-invoice-doc-lines">
							{docLines.map((line, i) => (
								<li
									key={line.id}
									className={
										i < rowCount ? 'is-captured' : i === pulseRow && !filled ? 'is-reading' : ''
									}
								>
									<span>{line.text}</span>
									<span className="cxp-invoice-amount">{line.amount}</span>
								</li>
							))}
						</ul>
					</section>

					<div className="cxp-invoice-mid" aria-hidden>
						<span className="cxp-invoice-bridge-text">{approved ? 'Done' : filled ? 'Copied' : 'Copying'}</span>
						<ArrowRight size={15} />
					</div>

					<section className="cxp-invoice-col">
						<p className="cxp-demo-col-label">In your books</p>
						<ul className="cxp-invoice-book-list">
							{bookRows.map((row, i) => (
								<motion.li
									key={row.item}
									className={i < rowCount ? 'is-on' : undefined}
									initial={false}
									animate={{ opacity: i < rowCount ? 1 : 0.3 }}
									transition={{ duration: 0.35 }}
								>
									<span className="cxp-invoice-book-item">{row.item}</span>
									<span className="cxp-invoice-book-meta">
										{row.qty} × <span className="cxp-invoice-amount">{row.amount}</span> · {row.category}
									</span>
								</motion.li>
							))}
						</ul>

						<div className="cxp-invoice-actions">
							{showApprove ? (
								<motion.button
									type="button"
									className={`cxp-invoice-approve${buttonPulse ? ' is-pulse' : ''}${approved ? ' is-approved' : ''}${phase === 'press' ? ' is-press' : ''}`}
									onClick={handleApprove}
									aria-label={approved ? 'Approved' : 'Approve payment'}
									animate={phase === 'press' ? { scale: 0.96 } : { scale: 1 }}
									transition={{ duration: 0.15 }}
								>
									{approved ? (
										<>
											<Check size={16} strokeWidth={2.5} />
											Approved
										</>
									) : (
										'Approve payment'
									)}
								</motion.button>
							) : (
								<span className="cxp-invoice-wait">Reading the bill…</span>
							)}
						</div>
					</section>
				</div>
			</div>
		</ProblemPanelLayout>
	);
}