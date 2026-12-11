import { ProblemPanelLayout } from '@/components/catalog-experience/sections/mockups/problem-panel-layout';
import { GenericProblemPanel } from '@/components/catalog-experience/sections/generic-problem-panel';

export function MvpProblemMockup({ id, summary, title }: { id: string; summary: string; title: string }) {
	switch (id) {
		case 'scope-creep':
			return (
				<ProblemPanelLayout
					summary={
						<>
							v1 is{' '}
							<span className="cxp-problem-hl cxp-problem-hl--accent">written before code</span>—in and out lists
							your stakeholders sign, <span className="cxp-problem-hl">so debate stops burning runway</span>.
						</>
					}
				>
					<div className="cxp-demo-surface cxp-demo-mvp">
						<div className="cxp-demo-head">
							<span className="cxp-demo-head-title">v1 scope board</span>
							<span className="cxp-demo-head-status is-ok">Signed off</span>
						</div>
						<div className="cxp-mvp-split">
							<div className="cxp-mvp-col in">
								<p className="cxp-demo-col-label">In v1</p>
								<ul>
									<li>Sign up + team invite</li>
									<li>Core workflow (create → assign)</li>
									<li>Stripe checkout</li>
									<li>Admin export</li>
								</ul>
							</div>
							<div className="cxp-mvp-col out">
								<p className="cxp-demo-col-label">Not v1</p>
								<ul>
									<li>Mobile apps</li>
									<li>SSO / SAML</li>
									<li>Advanced reporting</li>
									<li>Marketplace integrations</li>
								</ul>
							</div>
						</div>
					</div>
				</ProblemPanelLayout>
			);
		case 'throwaway-code':
			return (
				<ProblemPanelLayout
					summary={
						<>
							You get a{' '}
							<span className="cxp-problem-hl cxp-problem-hl--accent">repo, tests, and environments</span>—not a
							demo zip that forces a rewrite for v2.
						</>
					}
				>
					<div className="cxp-demo-surface cxp-demo-mvp">
						<div className="cxp-demo-head">
							<span className="cxp-demo-head-title">Handover package</span>
							<span className="cxp-demo-head-status is-ok">Production-ready</span>
						</div>
						<ul className="cxp-mvp-checklist">
							<li>GitHub repo in your org</li>
							<li>CI on main + staging deploy</li>
							<li>Critical path tests green</li>
							<li>Runbook + env variable list</li>
						</ul>
					</div>
				</ProblemPanelLayout>
			);
		case 'launch-blind':
			return (
				<ProblemPanelLayout
					summary={
						<>
							<span className="cxp-problem-hl cxp-problem-hl--accent">Activation and retention events</span> ship with
							v1—so week-one learning is data, not guesses.
						</>
					}
				>
					<div className="cxp-demo-surface cxp-demo-mvp">
						<div className="cxp-demo-head">
							<span className="cxp-demo-head-title">Launch dashboard</span>
							<span className="cxp-demo-head-status is-live">Week 1</span>
						</div>
						<div className="cxp-mvp-metrics">
							<div>
								<strong>68</strong>
								<span>Sign-ups</span>
							</div>
							<div>
								<strong>41%</strong>
								<span>Activated</span>
							</div>
							<div>
								<strong>12</strong>
								<span>Paid</span>
							</div>
						</div>
					</div>
				</ProblemPanelLayout>
			);
		case 'paywall-late':
			return (
				<ProblemPanelLayout
					summary={
						<>
							Auth and{' '}
							<span className="cxp-problem-hl cxp-problem-hl--accent">billing are in v1</span> when revenue matters—you
							can charge real customers on launch week.
						</>
					}
				>
					<div className="cxp-demo-surface cxp-demo-mvp">
						<div className="cxp-demo-head">
							<span className="cxp-demo-head-title">Checkout flow</span>
							<span className="cxp-demo-head-status is-ok">Live in staging</span>
						</div>
						<div className="cxp-mvp-checkout">
							<p>Pro plan · $49 / seat / mo</p>
							<button type="button" className="cxp-mvp-btn">
								Subscribe
							</button>
							<span className="cxp-mvp-fine">Stripe · webhooks wired to your app</span>
						</div>
					</div>
				</ProblemPanelLayout>
			);
		case 'investor-demo-gap':
			return (
				<ProblemPanelLayout
					summary={
						<>
							Demo flows are{' '}
							<span className="cxp-problem-hl cxp-problem-hl--accent">rehearsed on seed data</span>—with a script for
							what is real vs stubbed in the room.
						</>
					}
				>
					<div className="cxp-demo-surface cxp-demo-mvp">
						<div className="cxp-demo-head">
							<span className="cxp-demo-head-title">Investor walkthrough</span>
							<span className="cxp-demo-head-status is-warn">Dry run ✓</span>
						</div>
						<ol className="cxp-mvp-script">
							<li>Sign in as Acme Corp (seed tenant)</li>
							<li>Create project → assign teammate</li>
							<li>Show live Stripe test receipt</li>
							<li>Offline: “export queued” state</li>
						</ol>
					</div>
				</ProblemPanelLayout>
			);
		default:
			return <GenericProblemPanel title={title} summary={summary} />;
	}
}