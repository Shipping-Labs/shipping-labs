import { ProblemPanelLayout } from '@/components/catalog-experience/sections/mockups/problem-panel-layout';
import { GenericProblemPanel } from '@/components/catalog-experience/sections/generic-problem-panel';
import { useDemoReveal } from '@/components/catalog-experience/sections/mockups/use-demo-reveal';

function Status({ done, working, finished, tone = 'ok' }: { done: boolean; working: string; finished: string; tone?: 'ok' | 'warn' }) {
	return (
		<span className={`cxp-demo-head-status ${done ? `is-${tone}` : 'is-live'}`}>{done ? finished : working}</span>
	);
}

const IN_V1 = ['Sign up + team invite', 'Core workflow (create → assign)', 'Online payments', 'Admin dashboard'];
const NOT_V1 = ['Mobile apps', 'Single sign-on', 'Advanced reporting', 'Marketplace integrations'];

function ScopeMockup() {
	const { done, cls } = useDemoReveal(IN_V1.length + NOT_V1.length, { stepMs: 400 });
	return (
		<ProblemPanelLayout
			summary={
				<>
					v1 is <span className="cxp-problem-hl cxp-problem-hl--accent">agreed in week one</span>—what ships now and
					what waits—<span className="cxp-problem-hl">so debate stops burning runway</span>.
				</>
			}
		>
			<div className="cxp-demo-surface cxp-demo-mvp">
				<div className="cxp-demo-head">
					<span className="cxp-demo-head-title">v1 plan</span>
					<Status done={done} working="Deciding…" finished="Agreed · launch in 3 weeks" />
				</div>
				<div className="cxp-mvp-split">
					<div className="cxp-mvp-col in">
						<p className="cxp-demo-col-label">In v1</p>
						<ul>
							{IN_V1.map((t, i) => (
								<li key={t} className={cls(i)}>
									{t}
								</li>
							))}
						</ul>
					</div>
					<div className="cxp-mvp-col out">
						<p className="cxp-demo-col-label">After launch</p>
						<ul>
							{NOT_V1.map((t, i) => (
								<li key={t} className={cls(IN_V1.length + i)}>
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

const READY = [
	'Real sign-ups, saved securely',
	'Works on phone and desktop',
	'Key flows tested before launch',
	'Monitoring and backups switched on',
];

function RealProductMockup() {
	const { done, cls } = useDemoReveal(READY.length);
	return (
		<ProblemPanelLayout
			summary={
				<>
					You launch a <span className="cxp-problem-hl cxp-problem-hl--accent">real product people can use</span>
					—not a demo that has to be <span className="cxp-problem-hl">rebuilt before v2</span>.
				</>
			}
		>
			<div className="cxp-demo-surface cxp-demo-mvp">
				<div className="cxp-demo-head">
					<span className="cxp-demo-head-title">Launch readiness</span>
					<Status done={done} working="Checking…" finished="Ready for real users" />
				</div>
				<ul className="cxp-mvp-checklist is-plain">
					{READY.map((t, i) => (
						<li key={t} className={cls(i)}>
							{t}
						</li>
					))}
				</ul>
			</div>
		</ProblemPanelLayout>
	);
}

const METRICS = [
	{ n: '68', label: 'Sign-ups' },
	{ n: '41%', label: 'Activated' },
	{ n: '12', label: 'Paid' },
];

function AnalyticsMockup() {
	const { done, cls } = useDemoReveal(METRICS.length, { stepMs: 800 });
	return (
		<ProblemPanelLayout
			summary={
				<>
					<span className="cxp-problem-hl cxp-problem-hl--accent">Sign-up, activation and payment tracking</span>{' '}
					ships with v1—so week-one learning is data, not guesses.
				</>
			}
		>
			<div className="cxp-demo-surface cxp-demo-mvp">
				<div className="cxp-demo-head">
					<span className="cxp-demo-head-title">Launch dashboard</span>
					<Status done={done} working="Live" finished="Week 1" />
				</div>
				<div className="cxp-mvp-metrics">
					{METRICS.map((m, i) => (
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

function CheckoutMockup() {
	const { done, cls } = useDemoReveal(3, { stepMs: 750 });
	return (
		<ProblemPanelLayout
			summary={
				<>
					Accounts and <span className="cxp-problem-hl cxp-problem-hl--accent">payments are in v1</span> when revenue
					matters—you can charge real customers in launch week.
				</>
			}
		>
			<div className="cxp-demo-surface cxp-demo-mvp">
				<div className="cxp-demo-head">
					<span className="cxp-demo-head-title">Checkout</span>
					<Status done={done} working="Paying…" finished="Payment received" />
				</div>
				<div className="cxp-mvp-checkout">
					<p className={cls(0)}>Pro plan · billed monthly</p>
					<button type="button" className={cls(1, 'cxp-mvp-btn')} tabIndex={-1}>
						Subscribe
					</button>
					<span className={cls(2, 'cxp-mvp-fine')}>Cards, UPI and wallets · receipt sent automatically</span>
				</div>
			</div>
		</ProblemPanelLayout>
	);
}

const DEMO = [
	'Sign in as a sample customer',
	'Create a project → invite a teammate',
	'Take a test payment',
	'Show the week-one dashboard',
];

function InvestorDemoMockup() {
	const { done, cls } = useDemoReveal(DEMO.length);
	return (
		<ProblemPanelLayout
			summary={
				<>
					Demo flows are <span className="cxp-problem-hl cxp-problem-hl--accent">rehearsed with realistic data</span>
					—so nothing breaks <span className="cxp-problem-hl">when investors are watching</span>.
				</>
			}
		>
			<div className="cxp-demo-surface cxp-demo-mvp">
				<div className="cxp-demo-head">
					<span className="cxp-demo-head-title">Investor walkthrough</span>
					<Status done={done} working="Rehearsing…" finished="Rehearsed ✓" />
				</div>
				<ol className="cxp-mvp-script">
					{DEMO.map((t, i) => (
						<li key={t} className={cls(i)}>
							{t}
						</li>
					))}
				</ol>
			</div>
		</ProblemPanelLayout>
	);
}

export function MvpProblemMockup({ id, summary, title }: { id: string; summary: string; title: string }) {
	switch (id) {
		case 'scope-creep':
			return <ScopeMockup />;
		case 'throwaway-code':
			return <RealProductMockup />;
		case 'launch-blind':
			return <AnalyticsMockup />;
		case 'paywall-late':
			return <CheckoutMockup />;
		case 'investor-demo-gap':
			return <InvestorDemoMockup />;
		default:
			return <GenericProblemPanel title={title} summary={summary} />;
	}
}
