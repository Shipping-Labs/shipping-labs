import { motion, useReducedMotion } from 'framer-motion';
import {
	WebDashboardMini,
	WebSitemapViz,
	WebWireForm,
} from '@/components/catalog-experience/web-mobile/offering-ui-primitives';

export function DesignResearchViz({ slug, tabId }: { slug: string; tabId: string }) {
	const reduced = useReducedMotion();

	return (
		<div className="cxp-design-research-viz" aria-hidden>
			<Viz slug={slug} tabId={tabId} reduced={!!reduced} />
		</div>
	);
}

function Viz({
	slug,
	tabId,
	reduced,
}: {
	slug: string;
	tabId: string;
	reduced: boolean;
}) {
	if (tabId === 'discovery' || tabId === 'synth' || tabId === 'position' || tabId === 'framing') {
		return (
			<div className="cxp-design-rviz-interviews">
				{['Ops lead', 'New customer', 'Support'].map((who, i) => (
					<motion.div
						key={who}
						className="cxp-design-rviz-card"
						initial={{ opacity: 0, y: 6 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: reduced ? 0 : i * 0.12 }}
					>
						<span>{who}</span>
						<p>Recorded · 32m</p>
					</motion.div>
				))}
			</div>
		);
	}

	if (tabId === 'ia' || tabId === 'flows') {
		return <WebSitemapViz nodes={['Home', 'Workflow', 'Settings', 'Support']} root="Product" />;
	}

	if (tabId === 'usability' || tabId === 'test' || tabId === 'test-findings') {
		return (
			<div className="cxp-design-rviz-test">
				<div className="cxp-design-rviz-rec">
					<span className="cxp-design-rviz-rec-dot" />
					Session 03 · 12:04
				</div>
				<div className="cxp-design-rviz-task">
					<p>Task: complete first purchase</p>
					<div className="cxp-design-rviz-heatmap" />
				</div>
			</div>
		);
	}

	if (tabId === 'system' || tabId === 'concepts') {
		return (
			<div className="cxp-design-rviz-system">
				{['Button', 'Input', 'Table', 'Toast'].map((c, i) => (
					<motion.span
						key={c}
						initial={{ scale: 0.92, opacity: 0 }}
						animate={{ scale: 1, opacity: 1 }}
						transition={{ delay: reduced ? 0 : i * 0.08 }}
					>
						{c}
					</motion.span>
				))}
			</div>
		);
	}

	if (tabId === 'handoff' || tabId === 'spec') {
		return <WebWireForm />;
	}

	if (tabId === 'prototype') {
		return (
			<div className="cxp-design-rviz-proto">
				<span className="cxp-design-rviz-proto-play" />
				<p>Share · v3 · comments on</p>
			</div>
		);
	}

	if (tabId === 'workshop' || tabId === 'moments' || tabId === 'backlog') {
		return (
			<div className="cxp-design-rviz-sticky-wall">
				{['Pain', 'Owner', 'Fix', 'Metric'].map((label, i) => (
					<motion.div
						key={label}
						className={`cxp-design-rviz-sticky s-${i}`}
						animate={reduced ? undefined : { y: [0, -3, 0] }}
						transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.25 }}
					>
						{label}
					</motion.div>
				))}
			</div>
		);
	}

	if (tabId === 'metrics') {
		return <WebDashboardMini rows={2} />;
	}

	if (tabId === 'naming') {
		return (
			<ul className="cxp-design-rviz-names">
				<li className="on">HarborKit</li>
				<li>Stacklane</li>
				<li>Northwave</li>
			</ul>
		);
	}

	if (tabId === 'apply') {
		return (
			<div className="cxp-design-rviz-apply">
				<span className="cxp-design-rviz-appicon" />
				<span className="cxp-design-rviz-hero" />
			</div>
		);
	}

	if (slug === 'customer-experience-design') {
		return <WebDashboardMini rows={3} />;
	}

	return <WebSitemapViz nodes={['Phase', 'Output']} root="Research" />;
}