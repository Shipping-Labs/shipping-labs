import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
	WebDashboardMini,
	WebSitemapViz,
	WebWireForm,
} from '@/components/catalog-experience/web-mobile/offering-ui-primitives';

function Stage({ children }: { children: ReactNode }) {
	return (
		<div className="cxp-design-artifact-stage cxp-wm-artifact-stage cxp-wm-artifact-stage--bare">
			{children}
		</div>
	);
}

function FigmaChrome({ title, children }: { title: string; children: React.ReactNode }) {
	return (
		<div className="cxp-design-figma" aria-hidden>
			<div className="cxp-design-figma-top">
				<span className="cxp-design-figma-dot" />
				<span className="cxp-design-figma-dot" />
				<span className="cxp-design-figma-dot" />
				<span className="cxp-design-figma-title">{title}</span>
			</div>
			<div className="cxp-design-figma-body">{children}</div>
		</div>
	);
}

function ResearchDocViz() {
	const reduced = useReducedMotion();
	const quotes = [
		'“I retype the PO number every time.”',
		'“Empty state doesn’t say what to do next.”',
		'“Mobile form zooms on every field.”',
	];
	return (
		<FigmaChrome title="Research summary — v1">
			<div className="cxp-design-research-doc">
				<p className="cxp-design-artifact-kicker">Themes · n=12 interviews</p>
				<ul>
					{quotes.map((q, i) => (
						<motion.li
							key={q}
							initial={{ opacity: 0, x: -6 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ delay: reduced ? 0 : i * 0.18 }}
						>
							{q}
						</motion.li>
					))}
				</ul>
				<div className="cxp-design-metric-pill">
					<span>North star</span>
					<strong>Time to first shipped order</strong>
				</div>
			</div>
		</FigmaChrome>
	);
}

function FlowViz() {
	return (
		<FigmaChrome title="Checkout flow">
			<div className="cxp-design-flow-map" aria-hidden>
				{['Cart', 'Address', 'Pay', 'Confirm'].map((step, i) => (
					<div key={step} className="cxp-design-flow-node">
						<span>{step}</span>
						{i < 3 ? <span className="cxp-design-flow-arrow" /> : null}
					</div>
				))}
				<div className="cxp-design-flow-branch">
					<span className="cxp-design-flow-branch-label">Error</span>
					<span>Retry payment · save cart</span>
				</div>
			</div>
		</FigmaChrome>
	);
}

function HighFiViz() {
	return (
		<FigmaChrome title="Orders — table view">
			<WebDashboardMini rows={4} />
		</FigmaChrome>
	);
}

function PrototypeHotspots() {
	const reduced = useReducedMotion();
	return (
		<FigmaChrome title="Prototype · share link">
			<div className="cxp-design-proto-screen">
				<p className="cxp-design-artifact-kicker">Onboarding</p>
				<h4>Connect your store</h4>
				<WebWireForm highlight />
				{[1, 2].map(i => (
					<motion.span
						key={i}
						className="cxp-design-hotspot"
						style={{ top: `${28 + i * 22}%`, left: `${62 + i * 8}%` }}
						animate={reduced ? undefined : { scale: [1, 1.12, 1], opacity: [0.7, 1, 0.7] }}
						transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.4 }}
					/>
				))}
			</div>
		</FigmaChrome>
	);
}

function HandoffViz() {
	return (
		<FigmaChrome title="Specs · spacing">
			<div className="cxp-design-handoff" aria-hidden>
				<div className="cxp-design-handoff-screen" />
				<ul className="cxp-design-handoff-notes">
					<li>
						<span>16px</span> gutter
					</li>
					<li>
						<span>AA</span> contrast on primary
					</li>
					<li>
						<span>Focus</span> ring 2px cyan
					</li>
				</ul>
			</div>
		</FigmaChrome>
	);
}

function ScopeDocViz() {
	const rows = [
		{ label: 'In v1', items: ['Auth', 'Onboard', 'Billing'] },
		{ label: 'Later', items: ['Teams', 'SSO', 'Audit log'] },
	];
	return (
		<FigmaChrome title="Scope — MVP cut">
			<div className="cxp-design-scope">
				{rows.map(row => (
					<div key={row.label}>
						<p className="cxp-design-artifact-kicker">{row.label}</p>
						<div className="cxp-design-scope-chips">
							{row.items.map(item => (
								<span key={item}>{item}</span>
							))}
						</div>
					</div>
				))}
			</div>
		</FigmaChrome>
	);
}

function TestFindingsViz() {
	return (
		<FigmaChrome title="Usability — 5 sessions">
			<ul className="cxp-design-findings">
				<li>
					<strong>P0</strong> Pay button below fold on mobile
				</li>
				<li>
					<strong>P1</strong> “SKU” jargon on step 2
				</li>
				<li>
					<strong>P2</strong> Invite teammates buried
				</li>
			</ul>
		</FigmaChrome>
	);
}

function JourneyMapViz() {
	const stages = ['Discover', 'Buy', 'Onboard', 'Use', 'Renew'];
	const reduced = useReducedMotion();
	return (
		<div className="cxp-design-journey-wall" aria-hidden>
			{stages.map((s, i) => (
				<motion.div
					key={s}
					className="cxp-design-journey-col"
					initial={{ opacity: 0, y: 8 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: reduced ? 0 : i * 0.1 }}
				>
					<strong>{s}</strong>
					<span className="cxp-design-journey-stickies">
						<span>Touchpoint</span>
						<span className="pain">Pain</span>
						<span className="owner">Owner</span>
					</span>
				</motion.div>
			))}
		</div>
	);
}

function BlueprintViz() {
	return (
		<div className="cxp-design-blueprint" aria-hidden>
			<div className="cxp-design-blueprint-row">
				<span>Customer</span>
				<div className="cxp-design-blueprint-line" />
				<span>App</span>
				<div className="cxp-design-blueprint-line" />
				<span>Support macro</span>
			</div>
			<div className="cxp-design-blueprint-row back">
				<span>Billing</span>
				<div className="cxp-design-blueprint-line" />
				<span>Stripe</span>
				<div className="cxp-design-blueprint-line" />
				<span>Finance sheet</span>
			</div>
		</div>
	);
}

function BrandSwatches() {
	const colors = ['#5B6CFF', '#22D3EE', '#0B0F1A', '#E8EBF2'];
	return (
		<div className="cxp-design-brand-kit" aria-hidden>
			<div className="cxp-design-logo-mark">SL</div>
			<div className="cxp-design-swatches">
				{colors.map(c => (
					<span key={c} style={{ background: c }} title={c} />
				))}
			</div>
			<div className="cxp-design-type-sample">
				<p className="cxp-design-type-display">Shipping Labs</p>
				<p className="cxp-design-type-body">Inter · 15/24 body · AA contrast</p>
			</div>
		</div>
	);
}

function ArtifactInner({ slug, offeringId }: { slug: string; offeringId: string }) {
	const key = `${slug}:${offeringId}`;

	switch (offeringId) {
		case 'research-summary':
			return <ResearchDocViz />;
		case 'user-flows':
			return <FlowViz />;
		case 'high-fidelity-ui':
			return <HighFiViz />;
		case 'interactive-prototype':
		case 'clickable-prototype':
			return <PrototypeHotspots />;
		case 'handoff-notes':
			return <HandoffViz />;
		case 'scope-document':
			return <ScopeDocViz />;
		case 'test-findings':
			return <TestFindingsViz />;
		case 'demo-script':
			return (
				<FigmaChrome title="Demo script">
					<ol className="cxp-design-demo-script">
						<li>Land → value prop (45s)</li>
						<li>Sign up — stubbed SSO marked</li>
						<li>Hero workflow — real copy</li>
					</ol>
				</FigmaChrome>
			);
		case 'visual-language':
		case 'colour-and-type':
		case 'logo-suite':
		case 'usage-rules':
		case 'ui-integration':
		case 'template-examples':
			return <BrandSwatches />;
		case 'journey-map':
		case 'moment-playbooks':
			return <JourneyMapViz />;
		case 'service-blueprint':
			return <BlueprintViz />;
		case 'measurement-plan':
			return (
				<FigmaChrome title="CX scorecard">
					<div className="cxp-design-scorecard">
						{['Onboard CSAT', 'Time-to-value', 'Renewal save rate'].map(m => (
							<div key={m}>
								<span>{m}</span>
								<div className="cxp-design-score-bar" />
							</div>
						))}
					</div>
				</FigmaChrome>
			);
		case 'prioritised-backlog':
			return (
				<FigmaChrome title="Backlog — ranked">
					<ul className="cxp-design-backlog">
						<li>
							<span className="tag q">Quick</span> Fix billing email timing
						</li>
						<li>
							<span className="tag s">Structural</span> Self-serve onboarding
						</li>
						<li>
							<span className="tag c">Content</span> Support macro refresh
						</li>
					</ul>
				</FigmaChrome>
			);
		default:
			return (
				<FigmaChrome title={key}>
					<WebSitemapViz nodes={['Deliverable', 'States', 'Handoff']} />
				</FigmaChrome>
			);
	}
}

export function DesignOfferingArtifact({ slug, offeringId }: { slug: string; offeringId: string }) {
	return (
		<Stage>
			<ArtifactInner slug={slug} offeringId={offeringId} />
		</Stage>
	);
}