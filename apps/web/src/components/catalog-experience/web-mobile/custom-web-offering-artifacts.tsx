import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { WebBrowserMockup } from '@/components/catalog-experience/web-mobile/web-browser-mockup';
import {
	MobileFlowShell,
	useMobileFlowStep,
} from '@/components/catalog-experience/web-mobile/mobile-offering-flow-shell';
import {
	FlowStage,
	ServerToAppSync,
	WebCmsViz,
	WebDashboardMini,
	WebLoginViz,
	WebQuoteViz,
	WebSitemapViz,
} from '@/components/catalog-experience/web-mobile/offering-ui-primitives';

const panel = {
	initial: { opacity: 0, y: 12, scale: 0.98 },
	animate: { opacity: 1, y: 0, scale: 1 },
	exit: { opacity: 0, y: -8, scale: 0.98 },
	transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
};

export function CustomWebOfferingArtifact({ offeringId }: { offeringId: string }) {
	return (
		<AnimatePresence mode="wait">
			<motion.div key={offeringId} className="cxp-wm-artifact cxp-wm-artifact--wide" {...panel}>
				{offeringId === 'portal-custom' && <PartnerFlow />}
				{offeringId === 'configurator' && <QuoteFlow />}
				{offeringId === 'ops-replace' && <OpsFlow />}
				{offeringId === 'unify' && <UnifyFlow />}
				{offeringId === 'phased' && <PhasedFlow />}
			</motion.div>
		</AnimatePresence>
	);
}

function PartnerFlow() {
	const step = useMobileFlowStep(5, 2800);
	const labels = ['SSO', 'Tier rules', 'SKU filter', 'Audit log', 'Live'];

	return (
		<WebBrowserMockup url="partners.brand.com">
			<MobileFlowShell step={step} labels={labels}>
				<FlowStage>
					{step === 0 && <WebLoginViz />}
					{step === 1 && <WebDashboardMini rows={2} />}
					{step === 2 && <WebDashboardMini rows={4} />}
					{step === 3 && <WebCmsViz published={false} />}
					{step === 4 && (
						<div className="cxp-ui-launch">
							<Check size={28} aria-hidden />
							<span>Partner live</span>
						</div>
					)}
				</FlowStage>
			</MobileFlowShell>
		</WebBrowserMockup>
	);
}

function QuoteFlow() {
	const step = useMobileFlowStep(5, 2600);
	const totals = [12400, 13100, 14200, 15100, 15800];
	const labels = ['Inputs', 'Rules', 'Calc', 'Review', 'Quote'];

	return (
		<WebBrowserMockup url="quote.sales.com">
			<MobileFlowShell step={step} labels={labels}>
				<FlowStage>
					{step < 3 && <WebWireFormCompat />}
					<WebQuoteViz total={totals[step] ?? 15800} />
				</FlowStage>
			</MobileFlowShell>
		</WebBrowserMockup>
	);
}

function WebWireFormCompat() {
	return (
		<div className="cxp-ui-form cxp-ui-form--compact" aria-hidden>
			<label className="cxp-ui-field">
				<span>Qty</span>
				<input readOnly className="cxp-ui-input" value="48" />
			</label>
			<label className="cxp-ui-field">
				<span>Region</span>
				<input readOnly className="cxp-ui-input" value="West" />
			</label>
		</div>
	);
}

function OpsFlow() {
	const step = useMobileFlowStep(5, 2800);
	const labels = ['Sheet audit', 'Model', 'Migrate', 'Train', 'Cutover'];

	return (
		<WebBrowserMockup url="ops.new">
			<MobileFlowShell step={step} labels={labels}>
				<FlowStage>
					<div className="cxp-ui-split-ops">
						<div className="old">Sheets</div>
						<div className="arrow">→</div>
						<div className={step >= 4 ? 'new live' : 'new'}>App</div>
					</div>
					<WebDashboardMini rows={step >= 2 ? 4 : 2} />
				</FlowStage>
			</MobileFlowShell>
		</WebBrowserMockup>
	);
}

function UnifyFlow() {
	const step = useMobileFlowStep(5, 3000);
	const labels = ['Map tools', 'Hub API', 'Sync', 'Surface', 'One login'];

	return (
		<WebBrowserMockup url="staff.hub">
			<MobileFlowShell step={step} labels={labels}>
				<FlowStage>
					<WebSitemapViz nodes={['CRM', 'ERP', 'Support']} root="Staff hub" />
					{step >= 1 && <ServerToAppSync active={step < 4} />}
					{step >= 3 && <WebDashboardMini rows={3} />}
					{step === 4 && <WebLoginViz />}
				</FlowStage>
			</MobileFlowShell>
		</WebBrowserMockup>
	);
}

function PhasedFlow() {
	const step = useMobileFlowStep(5, 2800);
	const labels = ['Phase 0', 'Demo 1', 'Fund 2', 'Demo 2', 'Transfer'];

	return (
		<WebBrowserMockup url="program.roadmap">
			<MobileFlowShell step={step} labels={labels}>
				<FlowStage>
					<ul className="cxp-ui-phases" aria-hidden>
						{[0, 1, 2].map(i => (
							<li key={i} className={step >= i ? 'done' : ''}>
								<span>Slice {i + 1}</span>
								<em />
							</li>
						))}
					</ul>
					<WebDashboardMini rows={2} />
				</FlowStage>
			</MobileFlowShell>
		</WebBrowserMockup>
	);
}