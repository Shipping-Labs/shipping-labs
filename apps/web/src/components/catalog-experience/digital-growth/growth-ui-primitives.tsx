import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import { WebBrowserMockup } from '@/components/catalog-experience/web-mobile/web-browser-mockup';
import {
	MobileFlowShell,
	useMobileFlowStep,
} from '@/components/catalog-experience/web-mobile/mobile-offering-flow-shell';
import { FlowStage, ServerToAppSync, WebAdLpMatch, WebLocalViz } from '@/components/catalog-experience/web-mobile/offering-ui-primitives';

export function GrowthStage({ children }: { children: ReactNode }) {
	return <div className="cxp-growth-stage">{children}</div>;
}

export function GrowthFlowPanel({
	url,
	steps,
	ms,
	children,
}: {
	url: string;
	steps: string[];
	ms: number;
	children: (step: number) => ReactNode;
}) {
	const step = useMobileFlowStep(steps.length, ms);
	return (
		<WebBrowserMockup url={url}>
			<MobileFlowShell step={step} labels={steps}>
				<GrowthStage>{children(step)}</GrowthStage>
			</MobileFlowShell>
		</WebBrowserMockup>
	);
}

export function GrowthFunnel({ phase }: { phase: number }) {
	const stages = ['Click', 'LP', 'Form', 'SQL'];
	return (
		<div className="cxp-growth-funnel" aria-hidden>
			{stages.map((s, i) => (
				<div key={s} className={i <= phase ? 'on' : ''}>
					<span>{s}</span>
					{i < stages.length - 1 && <em className={i < phase ? 'flow' : ''} />}
				</div>
			))}
			<div className="cxp-growth-funnel-metric">
				<strong>{[420, 186, 48, 12][phase] ?? 12}</strong>
				<span>at stage</span>
			</div>
		</div>
	);
}

export function GrowthDashboard({ phase }: { phase: number }) {
	const metrics = [
		{ l: 'Spend', v: '$12.4k' },
		{ l: 'CPL', v: '$142' },
		{ l: 'SQL', v: '28' },
	];
	return (
		<div className="cxp-growth-dash" aria-hidden>
			<div className="cxp-growth-dash-kpis">
				{metrics.map((m, i) => (
					<div key={m.l} className={i <= phase ? 'on' : ''}>
						<span>{m.l}</span>
						<strong>{m.v}</strong>
					</div>
				))}
			</div>
			<div className="cxp-growth-dash-chart">
				{[35, 55, 40, 70, 50, 80].map((h, i) => (
					<motion.span
						key={i}
						initial={{ scaleY: 0 }}
						animate={{ scaleY: phase >= 1 ? 1 : 0.3 }}
						transition={{ delay: i * 0.06 }}
						style={{ height: `${h}%` }}
					/>
				))}
			</div>
		</div>
	);
}

export function GrowthEmailFlow({ phase }: { phase: number }) {
	const mails = ['Welcome', 'Case study', 'Book call'];
	return (
		<ul className="cxp-growth-email" aria-hidden>
			{mails.map((m, i) => (
				<li key={m} className={i <= phase ? 'sent' : ''}>
					<span />
					{m}
					<em>{i <= phase ? 'Sent' : 'Queued'}</em>
				</li>
			))}
		</ul>
	);
}

export function GrowthSerp({ phase }: { phase: number }) {
	const results = [
		{ title: 'Competitor — generic guide', pos: 1 },
		{ title: 'Your service page', pos: phase >= 2 ? 2 : 5, you: true },
		{ title: 'Directory listing', pos: 3 },
	];
	return (
		<div className="cxp-growth-serp" aria-hidden>
			<div className="cxp-growth-serp-bar">your service pricing</div>
			{results.map(r => (
				<motion.div
					key={r.title}
					className={`cxp-growth-serp-row${r.you ? ' you' : ''}`}
					animate={r.you ? { borderColor: phase >= 2 ? 'var(--cyan)' : '#2f3650' } : undefined}
				>
					<em>#{r.pos}</em>
					<span>{r.title}</span>
				</motion.div>
			))}
		</div>
	);
}

export function GrowthCrawlFix({ phase }: { phase: number }) {
	const issues = ['404 /old-pricing', 'Duplicate canonical', 'Sitemap 38 URLs'];
	return (
		<ul className="cxp-growth-crawl" aria-hidden>
			{issues.map((issue, i) => (
				<li key={issue} className={i < phase ? 'fixed' : ''}>
					{issue}
				</li>
			))}
		</ul>
	);
}

export function GrowthKeywordMap({ lit }: { lit: number }) {
	const nodes = ['Pricing intent', 'Comparison', 'Implementation'];
	return (
		<div className="cxp-growth-kmap" aria-hidden>
			{nodes.map((n, i) => (
				<div key={n} className={i < lit ? 'on' : ''}>
					{n}
					<span />
				</div>
			))}
		</div>
	);
}

export function GrowthSocialFeed({ phase }: { phase: number }) {
	const posts = [
		{ net: 'in', lines: 2 },
		{ net: 'ig', lines: 3 },
		{ net: 'in', lines: 2 },
	];
	return (
		<div className="cxp-growth-feed" aria-hidden>
			{posts.map((p, i) => (
				<motion.article
					key={i}
					className={i <= phase ? 'on' : ''}
					initial={{ opacity: 0.4 }}
					animate={{ opacity: i <= phase ? 1 : 0.4 }}
				>
					<span className={`cxp-growth-net ${p.net}`} />
					{Array.from({ length: p.lines }).map((_, j) => (
						<span key={j} className="line" />
					))}
					{i === phase && <span className="cxp-growth-cta-pill">Book a call</span>}
				</motion.article>
			))}
		</div>
	);
}

export function GrowthDmQueue({ phase }: { phase: number }) {
	return (
		<div className="cxp-growth-dm" aria-hidden>
			<div className={phase >= 0 ? 'on' : ''}>
				<strong>Pricing for enterprise?</strong>
				<em>2m ago</em>
			</div>
			<div className={phase >= 1 ? 'on' : ''}>
				<strong>Sent deck + calendar link</strong>
				<em>Now</em>
			</div>
			{phase >= 2 && <span className="cxp-growth-dm-tag">SQL · tagged</span>}
		</div>
	);
}

export function GrowthCalendarStrip({ lit }: { lit: number }) {
	const days = ['Mon', 'Wed', 'Fri', 'Mon'];
	return (
		<div className="cxp-growth-cal" aria-hidden>
			{days.map((d, i) => (
				<div key={`${d}-${i}`} className={i <= lit ? 'on' : ''}>
					<em>{d}</em>
					<span />
				</div>
			))}
		</div>
	);
}

export function GrowthEditorialBoard({ phase }: { phase: number }) {
	const cols = ['Brief', 'Draft', 'Review', 'Live'];
	return (
		<div className="cxp-growth-board" aria-hidden>
			{cols.map((c, i) => (
				<div key={c} className={i <= phase ? 'on' : ''}>
					<em>{c}</em>
					<span />
					{i === 1 && phase >= 1 && <span className="card" />}
				</div>
			))}
		</div>
	);
}

export function GrowthCompareTable({ phase }: { phase: number }) {
	const rows = ['Price', 'Support', 'Integrations'];
	return (
		<table className="cxp-growth-compare" aria-hidden>
			<tbody>
				{rows.map((r, i) => (
					<tr key={r} className={i <= phase ? 'on' : ''}>
						<td>{r}</td>
						<td>You</td>
						<td>Alt</td>
					</tr>
				))}
			</tbody>
		</table>
	);
}

export function GrowthHeroOrbit({ variant }: { variant: 'funnel' | 'serp' | 'social' | 'editorial' }) {
	const reduced = useReducedMotion();
	return (
		<div className={`cxp-growth-hero-orbit cxp-growth-hero-orbit--${variant}`} aria-hidden>
			{variant === 'funnel' && <GrowthFunnel phase={3} />}
			{variant === 'serp' && <GrowthSerp phase={2} />}
			{variant === 'social' && <GrowthSocialFeed phase={1} />}
			{variant === 'editorial' && <GrowthEditorialBoard phase={2} />}
			{!reduced && (
				<motion.span
					className="cxp-growth-hero-glow"
					animate={{ opacity: [0.35, 0.65, 0.35], scale: [0.98, 1.02, 0.98] }}
					transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
				/>
			)}
		</div>
	);
}

export function GrowthLocalPins({ lit }: { lit: number }) {
	return <WebLocalViz cities={['Chicago', 'Dallas', 'Seattle']} lit={lit} />;
}

export { WebAdLpMatch, ServerToAppSync, FlowStage as _FlowStage };