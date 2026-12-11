import { motion, useReducedMotion } from 'framer-motion';
import { Server } from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';

export function WebMiniNav({ active = 'Home' }: { active?: string }) {
	const links = ['Home', 'Services', 'Contact'];
	return (
		<nav className="cxp-ui-nav" aria-hidden>
			<span className="cxp-ui-nav-logo" />
			{links.map(l => (
				<span key={l} className={l === active ? 'on' : ''}>
					{l}
				</span>
			))}
		</nav>
	);
}

export function WebSitemapViz({ nodes, root = 'Home' }: { nodes: string[]; root?: string }) {
	return (
		<div className="cxp-ui-sitemap" aria-hidden>
			<div className="cxp-ui-sitemap-root">{root}</div>
			<div className="cxp-ui-sitemap-line" />
			<div className="cxp-ui-sitemap-nodes">
				{nodes.map(n => (
					<span key={n}>{n}</span>
				))}
			</div>
		</div>
	);
}

export function WebWireForm({ highlight }: { highlight?: boolean }) {
	return (
		<form className="cxp-ui-form" aria-hidden onSubmit={e => e.preventDefault()}>
			<label className="cxp-ui-field">
				<span>Name</span>
				<input readOnly value="Jordan Lee" className="cxp-ui-input" />
			</label>
			<label className="cxp-ui-field">
				<span>Work email</span>
				<input readOnly value="jordan@acme.co" className="cxp-ui-input" />
			</label>
			<label className="cxp-ui-field">
				<span>Message</span>
				<textarea readOnly className="cxp-ui-textarea" defaultValue="Need a quote for…" />
			</label>
			<button type="button" className={`cxp-ui-btn${highlight ? ' cxp-ui-btn--pulse' : ''}`}>
				Send enquiry
			</button>
		</form>
	);
}

export function ServerToAppSync({ active = true }: { active?: boolean }) {
	const reduced = useReducedMotion();
	return (
		<div className="cxp-ui-sync" aria-hidden>
			<div className="cxp-ui-sync-node cxp-ui-sync-node--server">
				<Server size={22} strokeWidth={1.4} />
				<span>API</span>
			</div>
			<div className="cxp-ui-sync-track">
				{[0, 1, 2].map(i => (
					<motion.span
						key={i}
						className="cxp-ui-packet"
						animate={
							active && !reduced
								? { x: [0, 48, 96], opacity: [0, 1, 0] }
								: undefined
						}
						transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.35, ease: 'easeInOut' }}
					/>
				))}
			</div>
			<div className="cxp-ui-sync-node cxp-ui-sync-node--crm">
				<span className="cxp-ui-crm-mark">HS</span>
				<span>CRM</span>
			</div>
		</div>
	);
}

export function WebDashboardMini({ rows = 3 }: { rows?: number }) {
	return (
		<div className="cxp-ui-dashboard" aria-hidden>
			<aside className="cxp-ui-dash-side">
				<span className="on" />
				<span />
				<span />
				<span />
			</aside>
			<div className="cxp-ui-dash-main">
				<div className="cxp-ui-dash-chart">
					{[40, 65, 45, 80, 55].map((h, i) => (
						<motion.span
							key={i}
							style={{ height: `${h}%` }}
							initial={{ scaleY: 0 }}
							animate={{ scaleY: 1 }}
							transition={{ delay: i * 0.08, duration: 0.4 }}
						/>
					))}
				</div>
				<div className="cxp-ui-dash-table">
					{Array.from({ length: rows }).map((_, i) => (
						<div key={i} className="cxp-ui-dash-row">
							<span />
							<span />
							<em />
						</div>
					))}
				</div>
			</div>
		</div>
	);
}

export function WebCrawlTable({ progress }: { progress: number }) {
	const rows = ['/services', '/about', '/blog/post-12', '/contact'];
	return (
		<div className="cxp-ui-crawl" aria-hidden>
			<div className="cxp-ui-crawl-bar">
				<span style={{ width: `${progress}%` }} />
			</div>
			<table>
				<tbody>
					{rows.map((url, i) => (
						<tr key={url} className={i * 25 < progress ? 'done' : ''}>
							<td>{url}</td>
							<td>200</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}

export function WebRedirectViz({ reduced }: { reduced: boolean }) {
	return (
		<div className="cxp-ui-redirect" aria-hidden>
			<div className="cxp-ui-redirect-old">yoursite.com/old/services</div>
			<motion.div
				className="cxp-ui-redirect-arrow"
				animate={reduced ? undefined : { opacity: [0.4, 1, 0.4] }}
				transition={{ duration: 1.2, repeat: Infinity }}
			>
				301 →
			</motion.div>
			<div className="cxp-ui-redirect-new">yoursite.com/services</div>
		</div>
	);
}

export function WebCmsViz({ published }: { published: boolean }) {
	return (
		<div className="cxp-ui-cms" aria-hidden>
			<div className="cxp-ui-cms-side">
				<strong>Fields</strong>
				<span className="on">Hero</span>
				<span>SEO</span>
				<span>CTA</span>
			</div>
			<div className="cxp-ui-cms-preview">
				<div className="cxp-ui-cms-hero" />
				<div className="cxp-ui-cms-lines">
					<span />
					<span />
				</div>
				<span className={`cxp-ui-cms-pub${published ? ' live' : ''}`}>{published ? 'Live' : 'Preview'}</span>
			</div>
		</div>
	);
}

export function WebPerfViz({ score }: { score: number }) {
	return (
		<div className="cxp-ui-perf" aria-hidden>
			<div className="cxp-ui-perf-ring" style={{ '--score': score } as CSSProperties}>
				<span>{score}</span>
			</div>
			<div className="cxp-ui-perf-bars">
				<label>
					LCP <em style={{ width: `${Math.min(score, 100)}%` }} />
				</label>
				<label>
					CLS <em style={{ width: `${Math.min(score - 8, 92)}%` }} />
				</label>
			</div>
		</div>
	);
}

export function WebLocalViz({ cities, lit }: { cities: string[]; lit: number }) {
	return (
		<div className="cxp-ui-local" aria-hidden>
			{cities.map((city, i) => (
				<div key={city} className={i < lit ? 'on' : ''}>
					<span className="cxp-ui-local-pin" />
					{city}
				</div>
			))}
		</div>
	);
}

export function WebStripeWebhook({ ok }: { ok: boolean }) {
	return (
		<div className={`cxp-ui-webhook${ok ? ' ok' : ''}`} aria-hidden>
			<span className="cxp-ui-webhook-dot" />
			POST /webhooks/stripe
			<strong>{ok ? '200' : '…'}</strong>
		</div>
	);
}

export function WebQueueViz({ state }: { state: 'ok' | 'retry' | 'dead' }) {
	return (
		<ul className="cxp-ui-queue" aria-hidden>
			<li className="ok">orders · 12 sent</li>
			<li className={state === 'retry' || state === 'dead' ? 'warn' : 'ok'}>retry · 3</li>
			<li className={state === 'dead' ? 'dead' : ''}>DLQ · replay</li>
		</ul>
	);
}

/* —— Mobile —— */

export function MobSystemStatus({ offline }: { offline?: boolean }) {
	return (
		<div className={`cxp-ui-mob-status${offline ? ' warn' : ''}`} aria-hidden>
			<span>{offline ? '···' : '5G'}</span>
			<span>9:41</span>
			<span>100%</span>
		</div>
	);
}

export function MobPushBanner({ title, sub }: { title: string; sub: string }) {
	return (
		<div className="cxp-ui-mob-banner" role="presentation">
			<span className="cxp-ui-mob-banner-icon" />
			<div>
				<strong>{title}</strong>
				<p>{sub}</p>
			</div>
		</div>
	);
}

export function MobOrderCard({ eta }: { eta?: string }) {
	return (
		<div className="cxp-ui-mob-order" aria-hidden>
			<div className="cxp-ui-mob-order-thumb" />
			<div>
				<strong>#4821</strong>
				<p>{eta ?? 'Preparing'}</p>
				<div className="cxp-ui-mob-order-bar">
					<span style={{ width: '72%' }} />
				</div>
			</div>
		</div>
	);
}

export function MobMapRoute({ reduced }: { reduced: boolean }) {
	return (
		<div className="cxp-ui-mob-map" aria-hidden>
			<span className="cxp-ui-mob-map-route" />
			<motion.span
				className="cxp-ui-mob-map-driver"
				animate={reduced ? undefined : { left: ['18%', '72%'], top: ['55%', '28%'] }}
				transition={{ duration: 3.5, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
			/>
			<span className="cxp-ui-mob-map-pin end" />
		</div>
	);
}

export function MobChatViz() {
	return (
		<div className="cxp-ui-mob-chat" aria-hidden>
			<div className="them">
				<span className="cxp-ui-mob-avatar" />
				<p>Send photos of the damage?</p>
			</div>
			<div className="me">
				<p>3 photos attached</p>
			</div>
			<div className="them typing">
				<span />
				<span />
				<span />
			</div>
		</div>
	);
}

export function MobOfflineQueue({ synced }: { synced: number }) {
	const items = ['Photo', 'Checklist', 'Signature'];
	return (
		<ul className="cxp-ui-mob-queue" aria-hidden>
			{items.map((l, i) => (
				<li key={l} className={i < synced ? 'done' : i === synced ? 'sync' : ''}>
					<span className="dot" />
					{l}
				</li>
			))}
		</ul>
	);
}

export function MobStoreViz({ status }: { status: 'reject' | 'review' }) {
	return (
		<div className={`cxp-ui-mob-store ${status}`} aria-hidden>
			<StoreGlyph />
			<div>
				<strong>App Store</strong>
				<p>{status === 'reject' ? 'Rejected' : 'In review'}</p>
			</div>
		</div>
	);
}

function StoreGlyph() {
	return <span className="cxp-ui-store-glyph"></span>;
}

export function WebPagePreview({
	highlight,
	dense,
}: {
	highlight?: 'hero' | 'grid' | 'form';
	dense?: boolean;
}) {
	return (
		<div className={`cxp-ui-page${dense ? ' cxp-ui-page--dense' : ''}`} data-hl={highlight ?? ''} aria-hidden>
			<WebMiniNav active="Services" />
			<div className="cxp-ui-page-hero">
				<div className="cxp-ui-page-hero-media" />
				<div className="cxp-ui-page-hero-copy">
					<span />
					<span />
					<span className="short" />
					<span className="cxp-ui-page-cta" />
				</div>
			</div>
			{!dense ? (
				<div className="cxp-ui-page-grid">
					{[1, 2, 3, 4].map(i => (
						<div key={i} className="cxp-ui-page-card" />
					))}
				</div>
			) : null}
			<div className="cxp-ui-page-trust">
				<span />
				<span />
				<span />
			</div>
		</div>
	);
}

export function WebMapDesktop({
	activePins = 3,
	labels = ['Austin', 'Denver', 'Toronto'],
}: {
	activePins?: number;
	labels?: string[];
}) {
	const coords = [
		{ x: '24%', y: '62%' },
		{ x: '50%', y: '34%' },
		{ x: '74%', y: '48%' },
	];
	return (
		<div className="cxp-ui-mapdesk" aria-hidden>
			<div className="cxp-ui-mapdesk-roads" />
			{labels.map((label, i) => (
				<span
					key={label}
					className={`cxp-ui-mapdesk-pin${i < activePins ? ' on' : ''}`}
					style={{ left: coords[i]?.x, top: coords[i]?.y }}
				>
					<em>{label}</em>
				</span>
			))}
			<div className="cxp-ui-mapdesk-legend">
				<span className="on" /> Open
				<span /> Draft
			</div>
		</div>
	);
}

export function WebAdLpMatch({ phase }: { phase: number }) {
	return (
		<div className="cxp-ui-adlp" aria-hidden>
			<div className={`cxp-ui-adlp-ad${phase === 0 ? ' flash' : ''}`}>
				<span className="cxp-ui-adlp-tag">Ad</span>
				<strong>Ship 40% faster</strong>
				<span />
				<span className="short" />
			</div>
			<div className="cxp-ui-adlp-arrow">→</div>
			<div className="cxp-ui-adlp-lp">
				{phase >= 1 && <span className="cxp-ui-utm">utm_campaign=q4</span>}
				<strong className={phase >= 2 ? 'match' : ''}>Ship 40% faster</strong>
				<span />
				<span />
				{phase >= 3 ? (
					<WebWireForm highlight />
				) : (
					<span className="cxp-ui-page-cta ghost" />
				)}
			</div>
		</div>
	);
}

export function WebLaunchScene({ phase }: { phase: number }) {
	const reduced = useReducedMotion();
	return (
		<div className="cxp-ui-launchscene" aria-hidden>
			<div className="cxp-ui-launchscene-product" />
			<div className="cxp-ui-launchscene-copy">
				<strong>{phase >= 4 ? 'Now available' : 'Launching Tuesday'}</strong>
				<motion.div
					className="cxp-ui-countdown"
					animate={phase >= 2 && !reduced ? { opacity: [0.7, 1, 0.7] } : undefined}
					transition={{ duration: 1.8, repeat: Infinity }}
				>
					<span>{phase < 4 ? '02' : '00'}</span>
					<span>{phase < 4 ? '14' : '00'}</span>
					<span>{phase < 4 ? '33' : '00'}</span>
				</motion.div>
				{phase >= 3 && <WebWireForm />}
			</div>
		</div>
	);
}

export function WebBlockLibrary({ lit }: { lit: number }) {
	const blocks = ['Hero', 'Proof', 'Pricing', 'FAQ', 'Footer', 'Form'];
	return (
		<div className="cxp-ui-blocklib" aria-hidden>
			{blocks.map((name, i) => (
				<div key={name} className={i <= lit ? 'on' : ''}>
					<em>{name}</em>
					<span />
				</div>
			))}
		</div>
	);
}

export function WebCroPanel({ phase }: { phase: number }) {
	const variant = phase >= 1 ? 'b' : 'a';
	return (
		<div className="cxp-ui-cropanel" aria-hidden>
			<WebAbSplit variant={variant} />
			<div className="cxp-ui-cro-stats">
				<label>
					Visitors <em style={{ width: `${Math.min(40 + phase * 12, 92)}%` }} />
				</label>
				<label>
					Form rate <em style={{ width: `${phase >= 4 ? 78 : 34 + phase * 6}%` }} />
				</label>
			</div>
		</div>
	);
}

export function WebSpeedScene({ phase, score }: { phase: number; score: number }) {
	const assets = [
		{ name: 'hero.webp', kb: phase >= 1 ? 42 : 180 },
		{ name: 'bundle.js', kb: phase >= 2 ? 88 : 210 },
		{ name: 'fonts.woff2', kb: phase >= 3 ? 24 : 96 },
	];
	return (
		<div className="cxp-ui-speedscene" aria-hidden>
			<WebPerfViz score={score} />
			<ul className="cxp-ui-assets">
				{assets.map(a => (
					<li key={a.name}>
						<span>{a.name}</span>
						<div className="bar">
							<span style={{ width: `${Math.min(a.kb / 2.2, 100)}%` }} />
						</div>
						<strong>{a.kb}kb</strong>
					</li>
				))}
			</ul>
			{phase >= 4 && <WebPagePreview dense highlight="form" />}
		</div>
	);
}

/** Web-app offering scenes (one primary UI per step — avoid repeating dashboard everywhere). */

export function WebPortalOrders() {
	const rows = [
		{ id: '#842', status: 'Shipped', pill: 'ok' },
		{ id: '#841', status: 'Processing', pill: '' },
		{ id: '#839', status: 'Delivered', pill: 'ok' },
	];
	return (
		<div className="cxp-ui-app-table" aria-hidden>
			<header>Your orders</header>
			{rows.map(r => (
				<div key={r.id} className="cxp-ui-app-row">
					<strong>{r.id}</strong>
					<span>{r.status}</span>
					<em className={r.pill}>Track</em>
				</div>
			))}
		</div>
	);
}

export function WebPortalDocs() {
	const docs = ['MSA-2024.pdf', 'SOW-signed.pdf', 'Invoice-Q3.pdf'];
	return (
		<ul className="cxp-ui-app-docs" aria-hidden>
			{docs.map(name => (
				<li key={name}>
					<span className="cxp-ui-app-doc-icon" />
					{name}
					<em>Download</em>
				</li>
			))}
		</ul>
	);
}

export function WebPortalSupport() {
	return (
		<div className="cxp-ui-app-inbox" aria-hidden>
			<div className="cxp-ui-app-inbox-head">Support · Case #4412</div>
			<div className="cxp-ui-app-inbox-thread">
				<p className="them">Need status on order #842?</p>
				<p className="me">Shipped today · tracking sent</p>
				<p className="them typing">Agent typing…</p>
			</div>
			<span className="cxp-ui-btn">Reply</span>
		</div>
	);
}

export function WebOpsExpenseForm() {
	return (
		<div className="cxp-ui-app-expense" aria-hidden>
			<strong>Expense batch #19</strong>
			<label>
				<span>Merchant</span>
				<input readOnly className="cxp-ui-input" value="Cloud hosting · $4,280" />
			</label>
			<label>
				<span>Receipt</span>
				<span className="cxp-ui-app-receipt-thumb" />
			</label>
			<span className="cxp-ui-btn">Submit for review</span>
		</div>
	);
}

export function WebOpsReviewBoard({ step }: { step: number }) {
	const cols = ['Submitted', 'Review', 'Approved'];
	return (
		<div className="cxp-ui-app-kanban" aria-hidden>
			{cols.map((col, i) => (
				<div key={col} className={i <= step ? 'on' : ''}>
					<em>{col}</em>
					<span className="cxp-ui-app-kanban-card" />
					{i === 1 && step >= 1 && <span className="cxp-ui-app-kanban-card accent" />}
				</div>
			))}
		</div>
	);
}

export function WebOpsExport() {
	return (
		<div className="cxp-ui-app-export" aria-hidden>
			<span className="cxp-ui-app-csv">audit-trail-q3.csv</span>
			<div className="cxp-ui-app-export-bars">
				<span />
				<span />
				<span />
			</div>
			<em>Exported for finance · 14:02 UTC</em>
		</div>
	);
}

export function WebSaasSignup() {
	return (
		<div className="cxp-ui-app-signup" aria-hidden>
			<strong>Create workspace</strong>
			<WebWireForm />
		</div>
	);
}

export function WebSaasBilling() {
	return (
		<div className="cxp-ui-app-billing" aria-hidden>
			<div className="cxp-ui-app-plan on">
				<em>Pro</em>
				<strong>$89/mo</strong>
			</div>
			<div className="cxp-ui-app-card">
				<span />
				<span>···· 4242</span>
			</div>
			<WebStripeWebhook ok />
		</div>
	);
}

export function WebSaasInvites() {
	const people = ['jordan@acme.co', 'sam@acme.co', 'dev@acme.co'];
	return (
		<ul className="cxp-ui-app-invites" aria-hidden>
			{people.map((email, i) => (
				<li key={email}>
					<span className="cxp-ui-mob-avatar" />
					{email}
					<em className={i < 2 ? 'sent' : 'pend'}>{i < 2 ? 'Joined' : 'Pending'}</em>
				</li>
			))}
		</ul>
	);
}

export function WebSaasOnboard({ done }: { done: number }) {
	const items = ['Connect data', 'Invite team', 'First project'];
	return (
		<ul className="cxp-ui-app-onboard" aria-hidden>
			{items.map((l, i) => (
				<li key={l} className={i < done ? 'done' : ''}>
					<span className="cxp-ui-app-check" />
					{l}
				</li>
			))}
		</ul>
	);
}

export function WebSaasAdminHome() {
	return (
		<div className="cxp-ui-app-admin" aria-hidden>
			<div className="cxp-ui-app-admin-kpis">
				<div>
					<strong>128</strong>
					<span>MAU</span>
				</div>
				<div>
					<strong>94%</strong>
					<span>Retention</span>
				</div>
				<div>
					<strong>12</strong>
					<span>Seats</span>
				</div>
			</div>
			<div className="cxp-ui-app-admin-usage">
				{[65, 40, 85, 55].map((h, i) => (
					<span key={i} style={{ height: `${h}%` }} />
				))}
			</div>
		</div>
	);
}

export function WebIntegrateScene({ phase }: { phase: number }) {
	return (
		<div className="cxp-ui-app-integrate" aria-hidden>
			{phase === 0 && <WebQueueViz state="ok" />}
			{phase === 1 && <ServerToAppSync active />}
			{phase === 2 && <WebQueueViz state="retry" />}
			{phase === 3 && (
				<div className="cxp-ui-app-replay">
					<strong>Dead letter · 3 events</strong>
					<span className="cxp-ui-btn">Replay to ERP</span>
				</div>
			)}
			{phase >= 4 && (
				<div className="cxp-ui-app-health">
					<span className="cxp-ui-webhook-dot on" />
					All queues green · 12m ago
				</div>
			)}
			{phase >= 1 && phase < 4 && (
				<div className="cxp-ui-app-erp">
					<span>ERP</span>
					<span>CRM</span>
					<span>Stripe</span>
				</div>
			)}
		</div>
	);
}

export function WebExtendScene({ phase }: { phase: number }) {
	return (
		<div className="cxp-ui-app-extend" aria-hidden>
			{phase === 0 && (
				<ul className="cxp-ui-app-audit">
					{['Billing module', 'Auth service', 'Reports API'].map((l, i) => (
						<li key={l} className={i === 0 ? 'warn' : ''}>
							{l}
						</li>
					))}
				</ul>
			)}
			{phase === 1 && (
				<div className="cxp-ui-app-isolate">
					<span>New API</span>
					<span className="wall" />
					<span>Legacy core</span>
				</div>
			)}
			{phase === 2 && (
				<div className="cxp-ui-app-module-ship">
					<strong>Billing v2</strong>
					<div className="cxp-ui-app-ship-bar">
						<motion.span
							initial={{ width: '12%' }}
							animate={{ width: '100%' }}
							transition={{ duration: 1.2 }}
						/>
					</div>
					<em>Deploying to staging…</em>
				</div>
			)}
			{phase === 3 && (
				<ul className="cxp-ui-app-tests">
					{['Unit', 'Contract', 'E2E'].map((t, i) => (
						<li key={t} className={i <= 2 ? 'pass' : ''}>
							{t} ✓
						</li>
					))}
				</ul>
			)}
			{phase >= 4 && <WebModuleToggles on={[true, true, true]} />}
		</div>
	);
}

export function WebLoginViz() {
	return (
		<div className="cxp-ui-login" aria-hidden>
			<span className="cxp-ui-login-logo" />
			<label>
				<span>Email</span>
				<input readOnly className="cxp-ui-input" value="jordan@acme.co" />
			</label>
			<label>
				<span>Password</span>
				<input readOnly type="password" className="cxp-ui-input" value="••••••••" />
			</label>
			<button type="button" className="cxp-ui-btn">
				Sign in
			</button>
			<span className="cxp-ui-login-sso">SSO with Okta</span>
		</div>
	);
}

export function WebLandingHero({ headline = 'Ship faster' }: { headline?: string }) {
	return (
		<div className="cxp-ui-lp-hero" aria-hidden>
			<div className="cxp-ui-lp-hero-copy">
				<h3>{headline}</h3>
				<span />
				<span />
			</div>
			<button type="button" className="cxp-ui-btn cxp-ui-btn--wide">
				Get started
			</button>
		</div>
	);
}

export function WebAbSplit({ variant }: { variant: 'a' | 'b' }) {
	return (
		<div className="cxp-ui-ab" aria-hidden>
			<div className={variant === 'a' ? 'on' : ''}>
				<em>A</em>
				<div className="cxp-ui-ab-block" />
			</div>
			<div className={variant === 'b' ? 'on' : ''}>
				<em>B</em>
				<div className="cxp-ui-ab-block accent" />
			</div>
		</div>
	);
}

export function WebQuoteViz({ total }: { total: number }) {
	return (
		<div className="cxp-ui-quote" aria-hidden>
			<div className="cxp-ui-quote-lines">
				{[1, 2, 3].map(i => (
					<div key={i}>
						<span />
						<strong>${Math.round(total / (4 - i * 0.3)).toLocaleString()}</strong>
					</div>
				))}
			</div>
			<div className="cxp-ui-quote-total">${total.toLocaleString()}</div>
		</div>
	);
}

export function WebModuleToggles({ on }: { on: boolean[] }) {
	const labels = ['Billing v2', 'Reports', 'API edge'];
	return (
		<ul className="cxp-ui-modules" aria-hidden>
			{labels.map((l, i) => (
				<li key={l} className={on[i] ? 'on' : ''}>
					<span className="cxp-ui-toggle" />
					{l}
				</li>
			))}
		</ul>
	);
}

export function FlowStage({
	children,
	variant = 'browser',
}: {
	children: ReactNode;
	variant?: 'browser' | 'phone';
}) {
	return <div className={`cxp-ui-stage cxp-ui-stage--${variant}`}>{children}</div>;
}