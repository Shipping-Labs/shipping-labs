import type { ReactNode } from 'react';
import type { DeliveryBentoId } from '@/data/studio-bento';

export type BentoSceneVariant = 'studio' | 'ops' | 'home' | 'product';

export function DeliveryBentoScene({
	id,
	variant = 'studio',
}: {
	id: DeliveryBentoId;
	variant?: BentoSceneVariant;
}) {
	if (variant === 'home') {
		switch (id) {
			case 'product-ui':
				return <HomeProductUiScene />;
			case 'micro':
				return <HomeAiScene />;
			case 'seo':
				return <HomeGrowthScene />;
			case 'strategy':
				return <HomeScopeScene />;
			case 'full-stack':
				return <HomeLaunchScene />;
			default:
				return null;
		}
	}

	if (variant === 'product') {
		switch (id) {
			case 'product-ui':
				return <ProductUiScene />;
			case 'micro':
				return <ProductConnectedScene />;
			case 'seo':
				return <ProductUsageScene />;
			case 'strategy':
				return <ProductPlanScene />;
			case 'full-stack':
				return <ProductLiveScene />;
			default:
				return null;
		}
	}

	if (variant === 'ops') {
		switch (id) {
			case 'product-ui':
				return <OpsProductUiScene />;
			case 'micro':
				return <OpsMicroScene />;
			case 'seo':
				return <OpsSeoScene />;
			case 'strategy':
				return <OpsStrategyScene />;
			case 'full-stack':
				return <OpsFullStackScene />;
			default:
				return null;
		}
	}

	switch (id) {
		case 'product-ui':
			return <StudioProductUiScene />;
		case 'micro':
			return <StudioMicroScene />;
		case 'seo':
			return <StudioSeoScene />;
		case 'strategy':
			return <StudioStrategyScene />;
		case 'full-stack':
			return <StudioFullStackScene />;
		default:
			return null;
	}
}

/* —— Studio (homepage / reference) —— */

function StudioProductUiScene() {
	return (
		<div className="cxp-delivery-stage cxp-delivery-stage--studio-web">
			<div className="cxp-delivery-layer cxp-delivery-layer--rest" aria-hidden>
				<div className="cxp-d-mock cxp-d-mock--browser cxp-d-piece-a">
					<div className="cxp-d-browser-bar">
						<span />
						<span />
						<span />
					</div>
					<div className="cxp-d-wire">
						<div className="cxp-d-wire-hero" />
						<div className="cxp-d-wire-grid">
							<span />
							<span />
							<span />
						</div>
					</div>
				</div>
			</div>
			<div className="cxp-delivery-layer cxp-delivery-layer--hover" aria-hidden>
				<div className="cxp-d-studio-split cxp-d-piece-a">
					<div className="cxp-d-mock cxp-d-mock--browser cxp-d-studio-browser">
						<div className="cxp-d-browser-bar">
							<span />
							<span />
							<span />
						</div>
						<div className="cxp-d-browser-tabs" aria-hidden>
							<span className="cxp-d-browser-tab">Website</span>
							<span className="cxp-d-browser-tab cxp-d-browser-tab--on">App</span>
						</div>
						<div className="cxp-d-studio-hero">
							<p className="cxp-d-studio-hero-h">
								Design-led sites that <em>earn trust</em>
							</p>
							<p className="cxp-d-studio-hero-sub">Clear hierarchy, motion, and performance.</p>
						</div>
						<div className="cxp-d-polished-cards cxp-d-studio-cards">
							<span />
							<span />
							<span />
						</div>
					</div>
					<div className="cxp-d-mock cxp-d-mock--phone cxp-d-studio-phone cxp-d-piece-b">
						<div className="cxp-d-phone-wallpaper" />
						<div className="cxp-d-phone-notch" />
						<p className="cxp-d-phone-time cxp-d-phone-time--light">6:21</p>
					</div>
				</div>
			</div>
		</div>
	);
}

function StudioMicroScene() {
	return (
		<div className="cxp-delivery-stage">
			<div className="cxp-delivery-layer cxp-delivery-layer--rest" aria-hidden>
				<div className="cxp-d-mock cxp-d-mock--phone cxp-d-mock--phone-tall cxp-d-piece-a">
					<div className="cxp-d-phone-wallpaper" />
					<div className="cxp-d-phone-notch" />
					<p className="cxp-d-phone-time cxp-d-phone-time--light">6:21</p>
					<p className="cxp-d-phone-date">Fri 11 Dec</p>
				</div>
			</div>
			<div className="cxp-delivery-layer cxp-delivery-layer--hover" aria-hidden>
				<div className="cxp-d-mock cxp-d-mock--phone cxp-d-mock--phone-tall cxp-d-piece-a">
					<div className="cxp-d-phone-wallpaper" />
					<div className="cxp-d-phone-notch" />
					<p className="cxp-d-phone-time cxp-d-phone-time--light">6:21</p>
					<div className="cxp-d-notif cxp-d-notif--glass cxp-d-piece-b">
						<span className="cxp-d-notif-avatar cxp-d-notif-avatar--dark" />
						<div>
							<strong>Ava</strong>
							<p>Pushed to prod</p>
						</div>
					</div>
					<div className="cxp-d-notif cxp-d-notif--glass cxp-d-notif--2 cxp-d-piece-c">
						<span className="cxp-d-notif-avatar cxp-d-notif-avatar--vercel" />
						<div>
							<strong>Vercel</strong>
							<p>Deployed!!</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

function StudioSeoScene() {
	return (
		<div className="cxp-delivery-stage cxp-delivery-stage--seo">
			<div className="cxp-delivery-layer cxp-delivery-layer--rest" aria-hidden>
				<div className="cxp-d-keyboard cxp-d-keyboard--rest cxp-d-piece-a" aria-hidden />
				<div className="cxp-d-chat cxp-d-chat--rest cxp-d-piece-b">
					<p>Ask me anything…</p>
					<span className="cxp-d-chat-send" />
				</div>
			</div>
			<div className="cxp-delivery-layer cxp-delivery-layer--hover" aria-hidden>
				<div className="cxp-d-keyboard cxp-d-keyboard--dim" aria-hidden />
				<div className="cxp-d-ai-panel cxp-d-piece-a">
					<div className="cxp-d-ai-user">
						<span>&quot;best voice agents&quot;</span>
						<span className="cxp-d-notif-avatar cxp-d-notif-avatar--dark cxp-d-ai-user-avatar" />
					</div>
					<p className="cxp-d-ai-answer">
						The best stacks tune latency and barge-in—not just raw scores{' '}
						<span className="cxp-d-ai-cite">[1][2]</span>. Shipping Labs ships React UI as fast as the
						model <span className="cxp-d-ai-cite">[3]</span>.
					</p>
					<p className="cxp-d-ai-refs">References · openai.com · deepgram.com</p>
				</div>
			</div>
		</div>
	);
}

function StudioStrategyScene() {
	return (
		<div className="cxp-delivery-stage">
			<div className="cxp-delivery-layer cxp-delivery-layer--rest" aria-hidden>
				<div className="cxp-d-mock cxp-d-mock--strategy cxp-d-piece-a">
					<p className="cxp-d-strategy-h">Build products people love</p>
					<p className="cxp-d-strategy-sub">Ship faster with a team that owns design through launch.</p>
					<div className="cxp-d-segment" aria-hidden>
						<span className="cxp-d-segment-on" />
						<span />
					</div>
					<div className="cxp-d-wire-grid cxp-d-strategy-grid">
						<span />
						<span />
						<span />
					</div>
				</div>
			</div>
			<div className="cxp-delivery-layer cxp-delivery-layer--hover" aria-hidden>
				<div className="cxp-d-call cxp-d-call--studio cxp-d-piece-a">
					<div className="cxp-d-call-video cxp-d-call-video--studio">
						<div className="cxp-d-call-avatar cxp-d-call-avatar--studio" />
						<div className="cxp-d-call-controls" aria-hidden>
							<span />
							<span />
							<span className="cxp-d-call-end" />
						</div>
					</div>
					<div className="cxp-d-call-pip cxp-d-call-pip--studio cxp-d-piece-b" />
				</div>
				<div className="cxp-d-float-avatar cxp-d-float-avatar--b cxp-d-piece-c" aria-hidden />
			</div>
		</div>
	);
}

function StudioFullStackScene() {
	return (
		<div className="cxp-delivery-stage cxp-delivery-stage--wide">
			<div className="cxp-delivery-layer cxp-delivery-layer--rest" aria-hidden>
				<div className="cxp-d-globe cxp-d-piece-a" />
				<div className="cxp-d-avatar-pin cxp-d-piece-b" style={{ top: '28%', left: '58%' }} />
				<div className="cxp-d-avatar-pin cxp-d-piece-c" style={{ top: '42%', left: '38%' }} />
				<div className="cxp-d-avatar-pin" style={{ top: '55%', left: '68%' }} />
			</div>
			<div className="cxp-delivery-layer cxp-delivery-layer--hover" aria-hidden>
				<div className="cxp-d-globe cxp-d-globe--lift cxp-d-piece-a" />
				<div className="cxp-d-deploy-badge cxp-d-piece-b">Production deploy</div>
				<div className="cxp-d-deploy-badge cxp-d-deploy-badge--2 cxp-d-piece-c">Design system v2</div>
			</div>
		</div>
	);
}

/* —— Ops (AI flagship) —— */

function OpsProductUiScene() {
	return (
		<div className="cxp-delivery-stage">
			<div className="cxp-delivery-layer cxp-delivery-layer--rest" aria-hidden>
				<div className="cxp-d-mock cxp-d-mock--browser cxp-d-piece-a">
					<div className="cxp-d-browser-bar">
						<span />
						<span />
						<span />
					</div>
					<div className="cxp-d-wire">
						<div className="cxp-d-wire-hero" />
						<div className="cxp-d-wire-grid">
							<span />
							<span />
							<span />
						</div>
					</div>
				</div>
			</div>
			<div className="cxp-delivery-layer cxp-delivery-layer--hover" aria-hidden>
				<div className="cxp-d-mock cxp-d-mock--browser cxp-d-piece-a">
					<div className="cxp-d-browser-bar">
						<span />
						<span />
						<span />
					</div>
					<div className="cxp-d-polished">
						<p className="cxp-d-polished-h">Ship the workflow</p>
						<div className="cxp-d-polished-row">
							<span className="cxp-d-pill cxp-d-pill--primary">Start build</span>
							<span className="cxp-d-pill">Preview</span>
						</div>
						<div className="cxp-d-polished-cards">
							<span />
							<span />
						</div>
					</div>
				</div>
				<span className="cxp-d-float-badge cxp-d-piece-b">Ready for review</span>
			</div>
		</div>
	);
}

/* —— Homepage (meaningful rest + hover) —— */

function HomeMiniFrame({ title, children }: { title: string; children: ReactNode }) {
	return (
		<div className="home-bento-frame" aria-hidden>
			<div className="home-bento-frame-bar">
				<span />
				<span />
				<span />
				<p>{title}</p>
			</div>
			<div className="home-bento-frame-body">{children}</div>
		</div>
	);
}

function HomeProductUiScene() {
	return (
		<div className="cxp-delivery-stage home-bento-stage">
			<div className="cxp-delivery-layer cxp-delivery-layer--rest" aria-hidden>
				<HomeMiniFrame title="Figma — Orders v1">
					<ul className="home-bento-list">
						<li className="on">User flow signed</li>
						<li>Table + filters</li>
						<li>Empty state</li>
					</ul>
				</HomeMiniFrame>
			</div>
			<div className="cxp-delivery-layer cxp-delivery-layer--hover" aria-hidden>
				<HomeMiniFrame title="Build — ready to ship">
					<div className="home-bento-spec">
						<span>8pt grid</span>
						<span>AA contrast</span>
						<span>Focus states</span>
					</div>
					<div className="home-bento-table">
						<span />
						<span />
						<span />
						<span className="accent" />
					</div>
				</HomeMiniFrame>
			</div>
		</div>
	);
}

function HomeAiScene() {
	return (
		<div className="cxp-delivery-stage home-bento-stage">
			<div className="cxp-delivery-layer cxp-delivery-layer--rest" aria-hidden>
				<HomeMiniFrame title="Site assistant">
					<div className="home-bento-chat">
						<p className="user">What’s included in v1?</p>
						<p className="bot">From your pricing page + FAQ — 3 bullets cited.</p>
					</div>
				</HomeMiniFrame>
			</div>
			<div className="cxp-delivery-layer cxp-delivery-layer--hover" aria-hidden>
				<HomeMiniFrame title="Handoff to support">
					<div className="home-bento-chat">
						<p className="user">I need a human — billing</p>
						<p className="bot handoff">Ticket #2841 → macro + owner</p>
					</div>
					<div className="home-bento-pill-row">
						<span className="on">Logged</span>
						<span>CRM sync</span>
					</div>
				</HomeMiniFrame>
			</div>
		</div>
	);
}

function HomeGrowthScene() {
	return (
		<div className="cxp-delivery-stage home-bento-stage">
			<div className="cxp-delivery-layer cxp-delivery-layer--rest" aria-hidden>
				<HomeMiniFrame title="Search — brand query">
					<div className="home-bento-serp">
						<strong>Shipping Labs — custom software & AI</strong>
						<span>shipping-labs.in</span>
						<p>Software products, AI automation and legacy modernisation…</p>
					</div>
				</HomeMiniFrame>
			</div>
			<div className="cxp-delivery-layer cxp-delivery-layer--hover" aria-hidden>
				<HomeMiniFrame title="Weekly scorecard">
					<div className="home-bento-metrics">
						<div>
							<span>Organic</span>
							<div className="bar" style={{ width: '72%' }} />
						</div>
						<div>
							<span>Form fills</span>
							<div className="bar accent" style={{ width: '58%' }} />
						</div>
					</div>
				</HomeMiniFrame>
			</div>
		</div>
	);
}

function HomeScopeScene() {
	return (
		<div className="cxp-delivery-stage home-bento-stage">
			<div className="cxp-delivery-layer cxp-delivery-layer--rest" aria-hidden>
				<HomeMiniFrame title="Plan — v1">
					<ul className="home-bento-checks">
						<li>In: Auth, dashboard, exports</li>
						<li>Later: Teams, SSO</li>
						<li>Goal: 10 hrs/week saved</li>
					</ul>
				</HomeMiniFrame>
			</div>
			<div className="cxp-delivery-layer cxp-delivery-layer--hover" aria-hidden>
				<HomeMiniFrame title="Discovery call — agenda">
					<ol className="home-bento-agenda">
						<li>Walk happy path (12m)</li>
						<li>Risks & integrations (8m)</li>
						<li>Budget + timeline (5m)</li>
					</ol>
				</HomeMiniFrame>
			</div>
		</div>
	);
}

function HomeLaunchScene() {
	return (
		<div className="cxp-delivery-stage cxp-delivery-stage--wide home-bento-stage">
			<div className="cxp-delivery-layer cxp-delivery-layer--rest" aria-hidden>
				<HomeMiniFrame title="Pipeline">
					<div className="home-bento-pipeline">
						<span className="done">Build</span>
						<span className="done">Staging</span>
						<span className="wait">Production</span>
					</div>
				</HomeMiniFrame>
			</div>
			<div className="cxp-delivery-layer cxp-delivery-layer--hover" aria-hidden>
				<HomeMiniFrame title="Go-live">
					<div className="home-bento-pipeline">
						<span className="done">Build</span>
						<span className="done">Staging</span>
						<span className="live">Production ✓</span>
					</div>
					<p className="home-bento-runbook">Live for customers · monitoring on</p>
				</HomeMiniFrame>
			</div>
		</div>
	);
}

function OpsMicroScene() {
	return (
		<div className="cxp-delivery-stage">
			<div className="cxp-delivery-layer cxp-delivery-layer--rest" aria-hidden>
				<div className="cxp-d-mock cxp-d-mock--phone cxp-d-piece-a">
					<div className="cxp-d-phone-notch" />
					<p className="cxp-d-phone-time">9:41</p>
					<div className="cxp-d-phone-lock" />
				</div>
			</div>
			<div className="cxp-delivery-layer cxp-delivery-layer--hover" aria-hidden>
				<div className="cxp-d-mock cxp-d-mock--phone cxp-d-piece-a">
					<div className="cxp-d-phone-notch" />
					<div className="cxp-d-notif cxp-d-piece-b">
						<span className="cxp-d-notif-dot" />
						<div>
							<strong>Approved</strong>
							<p>Invoice #4821 posted to books</p>
						</div>
					</div>
					<div className="cxp-d-notif cxp-d-notif--2 cxp-d-piece-c">
						<span className="cxp-d-notif-dot cxp-d-notif-dot--cyan" />
						<div>
							<strong>Handoff</strong>
							<p>Support thread needs a human</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

function OpsSeoScene() {
	return (
		<div className="cxp-delivery-stage">
			<div className="cxp-delivery-layer cxp-delivery-layer--rest" aria-hidden>
				<div className="cxp-d-mock cxp-d-mock--page cxp-d-piece-a">
					<p className="cxp-d-page-h">Automate operations work</p>
					<div className="cxp-d-page-lines">
						<span />
						<span />
						<span />
					</div>
				</div>
			</div>
			<div className="cxp-delivery-layer cxp-delivery-layer--hover" aria-hidden>
				<div className="cxp-d-chat cxp-d-piece-a">
					<p>Ask me anything…</p>
					<span className="cxp-d-chat-send" />
				</div>
				<div className="cxp-d-snippet cxp-d-piece-b">
					<p className="cxp-d-snippet-label">AI overview · cited</p>
					<p>Shipping Labs builds custom AI for invoices, support, and internal answers…</p>
				</div>
				<div className="cxp-d-keyboard cxp-d-piece-c" aria-hidden />
			</div>
		</div>
	);
}

function OpsStrategyScene() {
	return (
		<div className="cxp-delivery-stage">
			<div className="cxp-delivery-layer cxp-delivery-layer--rest" aria-hidden>
				<div className="cxp-d-mock cxp-d-mock--analytics cxp-d-piece-a">
					<div className="cxp-d-analytics-bars">
						<span style={{ height: '40%' }} />
						<span style={{ height: '68%' }} />
						<span style={{ height: '52%' }} />
						<span style={{ height: '88%' }} />
					</div>
					<p className="cxp-d-analytics-cap">Conversion by section</p>
				</div>
			</div>
			<div className="cxp-delivery-layer cxp-delivery-layer--hover" aria-hidden>
				<div className="cxp-d-call cxp-d-piece-a">
					<div className="cxp-d-call-video">
						<div className="cxp-d-call-avatar" />
					</div>
					<div className="cxp-d-call-pip cxp-d-piece-b" />
				</div>
				<div className="cxp-d-call-notes cxp-d-piece-c">
					<p>Fix hero CTA · measure scroll depth · defer 3D</p>
				</div>
			</div>
		</div>
	);
}

function OpsFullStackScene() {
	return (
		<div className="cxp-delivery-stage cxp-delivery-stage--wide">
			<div className="cxp-delivery-layer cxp-delivery-layer--rest" aria-hidden>
				<div className="cxp-d-globe cxp-d-piece-a" />
				<div className="cxp-d-avatar-pin cxp-d-piece-b" style={{ top: '28%', left: '58%' }} />
				<div className="cxp-d-avatar-pin cxp-d-piece-c" style={{ top: '42%', left: '38%' }} />
				<div className="cxp-d-avatar-pin" style={{ top: '55%', left: '68%' }} />
			</div>
			<div className="cxp-delivery-layer cxp-delivery-layer--hover" aria-hidden>
				<div className="cxp-d-ops cxp-d-piece-a">
					<div className="cxp-d-ops-row">
						<span>Deploy</span>
						<strong className="cxp-d-ops-ok">Healthy</strong>
					</div>
					<div className="cxp-d-ops-row">
						<span>Model cost</span>
						<strong>Within target</strong>
					</div>
					<div className="cxp-d-ops-spark cxp-d-piece-b" />
				</div>
				<div className="cxp-d-maint cxp-d-piece-c">
					<p>Maintenance window · Thu 02:00 UTC</p>
				</div>
			</div>
		</div>
	);
}
/* —— Product (custom software, MVP, engineering services) —— */

function ProductPlanScene() {
	return (
		<div className="cxp-delivery-stage">
			<div className="cxp-delivery-layer cxp-delivery-layer--rest" aria-hidden>
				<div className="cxp-d-mock cxp-d-mock--page cxp-d-piece-a">
					<p className="cxp-d-page-h">First release plan</p>
					<div className="cxp-d-page-lines">
						<span />
						<span />
						<span />
					</div>
				</div>
			</div>
			<div className="cxp-delivery-layer cxp-delivery-layer--hover" aria-hidden>
				<div className="cxp-d-call cxp-d-piece-a">
					<div className="cxp-d-call-video">
						<div className="cxp-d-call-avatar" />
					</div>
					<div className="cxp-d-call-pip cxp-d-piece-b" />
				</div>
				<div className="cxp-d-call-notes cxp-d-piece-c">
					<p>Core flow in v1 · reports later · live in 3 weeks</p>
				</div>
			</div>
		</div>
	);
}

function ProductUiScene() {
	return (
		<div className="cxp-delivery-stage">
			<div className="cxp-delivery-layer cxp-delivery-layer--rest" aria-hidden>
				<div className="cxp-d-mock cxp-d-mock--browser cxp-d-piece-a">
					<div className="cxp-d-browser-bar">
						<span />
						<span />
						<span />
					</div>
					<div className="cxp-d-wire">
						<div className="cxp-d-wire-hero" />
						<div className="cxp-d-wire-grid">
							<span />
							<span />
							<span />
						</div>
					</div>
				</div>
			</div>
			<div className="cxp-delivery-layer cxp-delivery-layer--hover" aria-hidden>
				<div className="cxp-d-mock cxp-d-mock--browser cxp-d-piece-a">
					<div className="cxp-d-browser-bar">
						<span />
						<span />
						<span />
					</div>
					<div className="cxp-d-polished">
						<p className="cxp-d-polished-h">Today&apos;s orders</p>
						<div className="cxp-d-polished-row">
							<span className="cxp-d-pill cxp-d-pill--primary">Approve</span>
							<span className="cxp-d-pill">Assign</span>
						</div>
						<div className="cxp-d-polished-cards">
							<span />
							<span />
						</div>
					</div>
				</div>
				<span className="cxp-d-float-badge cxp-d-piece-b">Weekly demo ready</span>
			</div>
		</div>
	);
}

function ProductConnectedScene() {
	return (
		<div className="cxp-delivery-stage">
			<div className="cxp-delivery-layer cxp-delivery-layer--rest" aria-hidden>
				<div className="cxp-d-mock cxp-d-mock--phone cxp-d-piece-a">
					<div className="cxp-d-phone-notch" />
					<p className="cxp-d-phone-time">9:41</p>
					<div className="cxp-d-phone-lock" />
				</div>
			</div>
			<div className="cxp-delivery-layer cxp-delivery-layer--hover" aria-hidden>
				<div className="cxp-d-mock cxp-d-mock--phone cxp-d-piece-a">
					<div className="cxp-d-phone-notch" />
					<div className="cxp-d-notif cxp-d-piece-b">
						<span className="cxp-d-notif-dot" />
						<div>
							<strong>Payment received</strong>
							<p>Order #1042 · receipt sent</p>
						</div>
					</div>
					<div className="cxp-d-notif cxp-d-notif--2 cxp-d-piece-c">
						<span className="cxp-d-notif-dot cxp-d-notif-dot--cyan" />
						<div>
							<strong>Synced</strong>
							<p>Invoice added to accounting</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

function ProductUsageScene() {
	return (
		<div className="cxp-delivery-stage">
			<div className="cxp-delivery-layer cxp-delivery-layer--rest" aria-hidden>
				<div className="cxp-d-mock cxp-d-mock--page cxp-d-piece-a">
					<p className="cxp-d-page-h">Week one</p>
					<div className="cxp-d-page-lines">
						<span />
						<span />
						<span />
					</div>
				</div>
			</div>
			<div className="cxp-delivery-layer cxp-delivery-layer--hover" aria-hidden>
				<div className="cxp-d-mock cxp-d-mock--analytics cxp-d-piece-a">
					<div className="cxp-d-analytics-bars">
						<span style={{ height: '32%' }} />
						<span style={{ height: '48%' }} />
						<span style={{ height: '66%' }} />
						<span style={{ height: '90%' }} />
					</div>
					<p className="cxp-d-analytics-cap">Active users by week</p>
				</div>
			</div>
		</div>
	);
}

function ProductLiveScene() {
	return (
		<div className="cxp-delivery-stage cxp-delivery-stage--wide">
			<div className="cxp-delivery-layer cxp-delivery-layer--rest" aria-hidden>
				<div className="cxp-d-globe cxp-d-piece-a" />
				<div className="cxp-d-avatar-pin cxp-d-piece-b" style={{ top: '28%', left: '58%' }} />
				<div className="cxp-d-avatar-pin cxp-d-piece-c" style={{ top: '42%', left: '38%' }} />
				<div className="cxp-d-avatar-pin" style={{ top: '55%', left: '68%' }} />
			</div>
			<div className="cxp-delivery-layer cxp-delivery-layer--hover" aria-hidden>
				<div className="cxp-d-ops cxp-d-piece-a">
					<div className="cxp-d-ops-row">
						<span>Status</span>
						<strong className="cxp-d-ops-ok">Live</strong>
					</div>
					<div className="cxp-d-ops-row">
						<span>Errors today</span>
						<strong>None</strong>
					</div>
					<div className="cxp-d-ops-spark cxp-d-piece-b" />
				</div>
				<div className="cxp-d-maint cxp-d-piece-c">
					<p>Next update · new report screen</p>
				</div>
			</div>
		</div>
	);
}
