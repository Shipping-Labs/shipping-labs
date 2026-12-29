import { GenericProblemPanel } from '@/components/catalog-experience/sections/generic-problem-panel';
import { ProblemPanelLayout } from '@/components/catalog-experience/sections/mockups/problem-panel-layout';
import { useDemoReveal } from '@/components/catalog-experience/sections/mockups/use-demo-reveal';

function Status({ done, working, finished, tone = 'ok' }: { done: boolean; working: string; finished: string; tone?: 'ok' | 'warn' }) {
	return (
		<span className={`cxp-demo-head-status ${done ? `is-${tone}` : 'is-live'}`}>{done ? finished : working}</span>
	);
}

const OPS_ROWS = [
	{ who: 'Operations', what: 'PO-2291 approved', note: 'Checked · 2m ago' },
	{ who: 'Accounts', what: 'Invoice matched to PO', note: 'No mismatch' },
	{ who: 'Sales', what: 'Order #8810 confirmed', note: 'Customer notified' },
];

function OpsAppMockup() {
	const { done, cls } = useDemoReveal(OPS_ROWS.length);
	return (
		<ProblemPanelLayout
			summary={
				<>
					One app with <span className="cxp-problem-hl cxp-problem-hl--accent">roles, checks and exports</span>—so
					your team stops working out of a shared sheet <span className="cxp-problem-hl">nobody trusts</span>.
				</>
			}
		>
			<div className="cxp-demo-surface cxp-demo-channels">
				<div className="cxp-demo-head">
					<span className="cxp-demo-head-title">Operations app</span>
					<Status done={done} working="Updating…" finished="All checks passed" />
				</div>
				<ul className="cxp-channels-queue">
					{OPS_ROWS.map((r, i) => (
						<li key={r.what} className={cls(i)}>
							<strong>{r.who}</strong>
							<span>{r.what}</span>
							<em>{r.note}</em>
						</li>
					))}
				</ul>
			</div>
		</ProblemPanelLayout>
	);
}

const FLOW = [
	{ step: 'Request', note: 'Sales raises it' },
	{ step: 'Review', note: 'Ops checks stock' },
	{ step: 'Approve', note: 'Manager signs off' },
	{ step: 'Dispatch', note: 'Customer updated' },
];

function WorkflowMockup() {
	const { done, cls } = useDemoReveal(FLOW.length, { stepMs: 800 });
	return (
		<ProblemPanelLayout
			summary={
				<>
					Software that follows{' '}
					<span className="cxp-problem-hl cxp-problem-hl--accent">your process, step by step</span>—not a tool you
					bend with <span className="cxp-problem-hl">workarounds and side spreadsheets</span>.
				</>
			}
		>
			<div className="cxp-demo-surface cxp-demo-mvp">
				<div className="cxp-demo-head">
					<span className="cxp-demo-head-title">Order approval · your way</span>
					<Status done={done} working="In progress" finished="Completed in 14 min" />
				</div>
				<div className="cxp-flow-steps">
					{FLOW.map((f, i) => (
						<div key={f.step} className={cls(i, 'cxp-flow-step')}>
							<strong>{f.step}</strong>
							{f.note}
						</div>
					))}
				</div>
			</div>
		</ProblemPanelLayout>
	);
}

const SYNC = [
	{ text: 'Website orders → Inventory', note: '31 synced', warn: false },
	{ text: 'CRM → Accounting', note: '248 synced', warn: false },
	{ text: 'Payments → Order status', note: '57 synced', warn: false },
	{ text: '1 record missing a GST number', note: 'Ops alerted', warn: true },
];

function SyncMockup() {
	const { done, cls } = useDemoReveal(SYNC.length);
	return (
		<ProblemPanelLayout
			summary={
				<>
					Your systems <span className="cxp-problem-hl cxp-problem-hl--accent">update each other automatically</span>
					—and if something fails, <span className="cxp-problem-hl">the right person hears about it</span>.
				</>
			}
		>
			<div className="cxp-demo-surface cxp-demo-mvp">
				<div className="cxp-demo-head">
					<span className="cxp-demo-head-title">Auto-sync · today</span>
					<Status done={done} working="Syncing…" finished="1 item needs a look" tone="warn" />
				</div>
				<ul className="cxp-sync-log">
					{SYNC.map((s, i) => (
						<li key={s.text} className={cls(i, s.warn ? 'is-warn' : '')}>
							<span>{s.text}</span>
							<em>{s.note}</em>
						</li>
					))}
				</ul>
			</div>
		</ProblemPanelLayout>
	);
}

const MOVED = [
	{ n: '12,480', label: 'Customers moved' },
	{ n: '86,200', label: 'Orders moved' },
	{ n: '0', label: 'Mismatches' },
];

function MoveOverMockup() {
	const { done, cls } = useDemoReveal(MOVED.length, { stepMs: 800 });
	return (
		<ProblemPanelLayout
			summary={
				<>
					New software that <span className="cxp-problem-hl cxp-problem-hl--accent">changes when your business does</span>
					—with your existing records <span className="cxp-problem-hl">moved over and checked</span>.
				</>
			}
		>
			<div className="cxp-demo-surface cxp-demo-mvp">
				<div className="cxp-demo-head">
					<span className="cxp-demo-head-title">Moving to the new system</span>
					<Status done={done} working="Checking records…" finished="Ready to switch" />
				</div>
				<div className="cxp-mvp-metrics">
					{MOVED.map((m, i) => (
						<div key={m.label} className={cls(i)}>
							<strong>{m.n}</strong>
							<span>{m.label}</span>
						</div>
					))}
				</div>
			</div>
		</ProblemPanelLayout>
	);
}

const FIRST = ['Order entry + approvals', 'Stock view by warehouse', 'Daily summary on WhatsApp'];
const LATER = ['Supplier portal', 'Advanced reports', 'Mobile app for field staff'];

function FirstReleaseMockup() {
	const { done, cls } = useDemoReveal(FIRST.length + LATER.length, { stepMs: 450 });
	return (
		<ProblemPanelLayout
			summary={
				<>
					A <span className="cxp-problem-hl cxp-problem-hl--accent">first release in weeks</span>, then planned
					improvements—so your team uses something real early,{' '}
					<span className="cxp-problem-hl">not an endless wish list</span>.
				</>
			}
		>
			<div className="cxp-demo-surface cxp-demo-mvp">
				<div className="cxp-demo-head">
					<span className="cxp-demo-head-title">Release plan</span>
					<Status done={done} working="Planning…" finished="First release in 3 weeks" />
				</div>
				<div className="cxp-mvp-split">
					<div className="cxp-mvp-col in">
						<p className="cxp-demo-col-label">First release</p>
						<ul>
							{FIRST.map((t, i) => (
								<li key={t} className={cls(i)}>
									{t}
								</li>
							))}
						</ul>
					</div>
					<div className="cxp-mvp-col out">
						<p className="cxp-demo-col-label">Next phases</p>
						<ul>
							{LATER.map((t, i) => (
								<li key={t} className={cls(FIRST.length + i)}>
									{t}
								</li>
							))}
						</ul>
					</div>
				</div>
			</div>
		</ProblemPanelLayout>
	);
}

export function CustomSoftwareProblemMockup({ id, summary, title }: { id: string; summary: string; title: string }) {
	switch (id) {
		case 'spreadsheets':
			return <OpsAppMockup />;
		case 'workarounds':
			return <WorkflowMockup />;
		case 'manual-bridge':
			return <SyncMockup />;
		case 'vendor-lock':
			return <MoveOverMockup />;
		case 'scope-creep':
			return <FirstReleaseMockup />;
		default:
			return <GenericProblemPanel title={title} summary={summary} />;
	}
}
