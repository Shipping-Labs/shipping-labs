import { useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';
import { WebBrowserMockup } from '@/components/catalog-experience/web-mobile/web-browser-mockup';
import {
	MobileFlowShell,
	useMobileFlowStep,
} from '@/components/catalog-experience/web-mobile/mobile-offering-flow-shell';
import {
	FlowStage,
	ServerToAppSync,
	WebBlockLibrary,
	WebCmsViz,
	WebCrawlTable,
	WebDashboardMini,
	WebMapDesktop,
	WebMiniNav,
	WebPagePreview,
	WebRedirectViz,
	WebSitemapViz,
	WebSpeedScene,
	WebWireForm,
} from '@/components/catalog-experience/web-mobile/offering-ui-primitives';

const panel = {
	initial: { opacity: 0, y: 12, scale: 0.98 },
	animate: { opacity: 1, y: 0, scale: 1 },
	exit: { opacity: 0, y: -8, scale: 0.98 },
	transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
};

export function WebsiteOfferingArtifact({ offeringId }: { offeringId: string }) {
	return (
		<AnimatePresence mode="wait">
			<motion.div key={offeringId} className="cxp-wm-artifact cxp-wm-artifact--wide" {...panel}>
				{offeringId === 'corporate' && <CorporateFlow />}
				{offeringId === 'replatform' && <ReplatformFlow />}
				{offeringId === 'cms' && <CmsFlow />}
				{offeringId === 'perf' && <PerfFlow />}
				{offeringId === 'local' && <LocalFlow />}
			</motion.div>
		</AnimatePresence>
	);
}

function Browser({ children, url }: { children: ReactNode; url?: string }) {
	return <WebBrowserMockup url={url}>{children}</WebBrowserMockup>;
}

const CORP_STEPS = ['Workshop', 'Sitemap', 'IA tree', 'CRM sync', 'Build'];

function CorporateFlow() {
	const step = useMobileFlowStep(CORP_STEPS.length, 3000);

	return (
		<Browser url="yoursite.com">
			<MobileFlowShell step={step} labels={CORP_STEPS}>
				<FlowStage>
					{step === 0 && (
						<>
							<WebPagePreview highlight="hero" />
							<WebDashboardMini rows={2} />
						</>
					)}
					{step === 1 && (
						<>
							<WebSitemapViz nodes={['About', 'Blog', 'Careers']} />
							<WebPagePreview dense />
						</>
					)}
					{step === 2 && (
						<>
							<WebSitemapViz nodes={['Services', 'Proof', 'Pricing']} root="Services" />
							<WebPagePreview highlight="grid" />
						</>
					)}
					{step === 3 && (
						<>
							<WebWireForm highlight />
							<ServerToAppSync active />
							<WebMiniNav active="Contact" />
						</>
					)}
					{step === 4 && (
						<>
							<WebPagePreview />
							<div className="cxp-ui-launch cxp-ui-launch--sm">
								<Check size={22} aria-hidden />
								<span>Sitemap locked · staging deploy</span>
							</div>
						</>
					)}
				</FlowStage>
			</MobileFlowShell>
		</Browser>
	);
}

const REPL_STEPS = ['Crawl', 'Map', '301', 'Meta', 'Stable'];

function ReplatformFlow() {
	const step = useMobileFlowStep(REPL_STEPS.length, 2800);
	const reduced = useReducedMotion();
	const crawlPct = [18, 42, 68, 88, 100][step] ?? 100;

	return (
		<Browser url="migrate.yoursite.com">
			<MobileFlowShell step={step} labels={REPL_STEPS}>
				<FlowStage>
					{step <= 1 && (
						<>
							<WebCrawlTable progress={crawlPct} />
							<WebPagePreview dense />
						</>
					)}
					{step === 2 && (
						<>
							<WebRedirectViz reduced={!!reduced} />
							<WebPagePreview highlight="hero" />
						</>
					)}
					{step === 3 && (
						<>
							<WebMiniNav active="Services" />
							<WebPagePreview highlight="grid" />
						</>
					)}
					{step === 4 && <WebDashboardMini rows={4} />}
				</FlowStage>
			</MobileFlowShell>
		</Browser>
	);
}

const CMS_STEPS = ['Draft', 'Preview', 'Roles', 'Publish', 'Live'];

function CmsFlow() {
	const step = useMobileFlowStep(CMS_STEPS.length, 2600);
	const [pub, setPub] = useState(false);
	const reduced = useReducedMotion();

	useEffect(() => {
		if (step !== 3 || reduced) return;
		const t = setInterval(() => setPub(p => !p), 1400);
		return () => clearInterval(t);
	}, [step, reduced]);

	return (
		<Browser url="cms.yoursite.com">
			<MobileFlowShell step={step} labels={CMS_STEPS}>
				<FlowStage>
					{step <= 1 && <WebCmsViz published={false} />}
					{step === 2 && <WebBlockLibrary lit={3} />}
					{step === 3 && <WebCmsViz published={pub} />}
					{step >= 4 && <WebPagePreview highlight="hero" />}
				</FlowStage>
			</MobileFlowShell>
		</Browser>
	);
}

const PERF_STEPS = ['Audit', 'Images', 'Fonts', 'Scripts', 'Pass'];
const PERF_SCORES = [58, 66, 76, 88, 94];

function PerfFlow() {
	const step = useMobileFlowStep(PERF_STEPS.length, 2400);
	const score = PERF_SCORES[step] ?? 94;

	return (
		<Browser url="pagespeed.yoursite.com">
			<MobileFlowShell step={step} labels={PERF_STEPS}>
				<FlowStage>
					{step < 4 ? (
						<WebSpeedScene phase={step} score={score} />
					) : (
						<WebPagePreview highlight="form" />
					)}
				</FlowStage>
			</MobileFlowShell>
		</Browser>
	);
}

const LOCAL_STEPS = ['Markets', 'Template', 'Schema', 'Index', 'Live'];

function LocalFlow() {
	const step = useMobileFlowStep(LOCAL_STEPS.length, 2800);
	const pins = step >= 4 ? 3 : Math.max(1, step);

	return (
		<Browser url="yoursite.com/locations">
			<MobileFlowShell step={step} labels={LOCAL_STEPS}>
				<FlowStage>
					<WebMapDesktop activePins={pins} />
					{step >= 2 && <WebSitemapViz nodes={['JSON-LD', 'NAP', 'GMB']} root="Location" />}
					{step >= 3 && <WebPagePreview highlight="grid" dense />}
				</FlowStage>
			</MobileFlowShell>
		</Browser>
	);
}