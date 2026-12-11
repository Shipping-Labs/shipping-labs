import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { WebBrowserMockup } from '@/components/catalog-experience/web-mobile/web-browser-mockup';
import {
	MobileFlowShell,
	useMobileFlowStep,
} from '@/components/catalog-experience/web-mobile/mobile-offering-flow-shell';
import {
	FlowStage,
	WebExtendScene,
	WebIntegrateScene,
	WebLoginViz,
	WebOpsExpenseForm,
	WebOpsExport,
	WebOpsReviewBoard,
	WebPortalDocs,
	WebPortalOrders,
	WebPortalSupport,
	WebSaasAdminHome,
	WebSaasBilling,
	WebSaasInvites,
	WebSaasOnboard,
	WebSaasSignup,
} from '@/components/catalog-experience/web-mobile/offering-ui-primitives';

const panel = {
	initial: { opacity: 0, y: 12, scale: 0.98 },
	animate: { opacity: 1, y: 0, scale: 1 },
	exit: { opacity: 0, y: -8, scale: 0.98 },
	transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
};

export function WebAppOfferingArtifact({ offeringId }: { offeringId: string }) {
	return (
		<AnimatePresence mode="wait">
			<motion.div key={offeringId} className="cxp-wm-artifact cxp-wm-artifact--wide" {...panel}>
				{offeringId === 'portal' && <PortalFlow />}
				{offeringId === 'internal' && <InternalFlow />}
				{offeringId === 'saas' && <SaasFlow />}
				{offeringId === 'integrate' && <IntegrateFlow />}
				{offeringId === 'extend' && <ExtendFlow />}
			</motion.div>
		</AnimatePresence>
	);
}

const PORTAL_STEPS = ['Login', 'Orders', 'Documents', 'Support', 'Resolved'];

function PortalFlow() {
	const step = useMobileFlowStep(PORTAL_STEPS.length, 2800);

	return (
		<WebBrowserMockup url="portal.acme.com">
			<MobileFlowShell step={step} labels={PORTAL_STEPS}>
				<FlowStage>
					{step === 0 && <WebLoginViz />}
					{step === 1 && <WebPortalOrders />}
					{step === 2 && <WebPortalDocs />}
					{step === 3 && <WebPortalSupport />}
					{step === 4 && (
						<div className="cxp-ui-launch">
							<Check size={28} aria-hidden />
							<span>Case closed · CSAT sent</span>
						</div>
					)}
				</FlowStage>
			</MobileFlowShell>
		</WebBrowserMockup>
	);
}

const INTERNAL_STEPS = ['Submit', 'Review', 'Approve', 'Export', 'Archive'];

function InternalFlow() {
	const step = useMobileFlowStep(INTERNAL_STEPS.length, 2600);

	return (
		<WebBrowserMockup url="ops.internal">
			<MobileFlowShell step={step} labels={INTERNAL_STEPS}>
				<FlowStage>
					{step === 0 && <WebOpsExpenseForm />}
					{step === 1 && <WebOpsReviewBoard step={1} />}
					{step === 2 && <WebOpsReviewBoard step={2} />}
					{step === 3 && <WebOpsExport />}
					{step === 4 && (
						<div className="cxp-ui-app-archive">
							<span />
							<span />
							<em>Batch #19 archived · immutable log</em>
						</div>
					)}
				</FlowStage>
			</MobileFlowShell>
		</WebBrowserMockup>
	);
}

const SAAS_STEPS = ['Signup', 'Stripe', 'Invite', 'Onboard', 'Active'];

function SaasFlow() {
	const step = useMobileFlowStep(SAAS_STEPS.length, 2800);

	return (
		<WebBrowserMockup url="app.product.io">
			<MobileFlowShell step={step} labels={SAAS_STEPS}>
				<FlowStage>
					{step === 0 && <WebSaasSignup />}
					{step === 1 && <WebSaasBilling />}
					{step === 2 && <WebSaasInvites />}
					{step === 3 && <WebSaasOnboard done={2} />}
					{step === 4 && (
						<>
							<WebSaasAdminHome />
							<div className="cxp-ui-launch cxp-ui-launch--sm">
								<Check size={22} aria-hidden />
								<span>Workspace live</span>
							</div>
						</>
					)}
				</FlowStage>
			</MobileFlowShell>
		</WebBrowserMockup>
	);
}

const INTEG_STEPS = ['Queue', 'Push', 'Retry', 'Replay', 'Clear'];

function IntegrateFlow() {
	const step = useMobileFlowStep(INTEG_STEPS.length, 2400);

	return (
		<WebBrowserMockup url="sync.acme.com">
			<MobileFlowShell step={step} labels={INTEG_STEPS}>
				<FlowStage>
					<WebIntegrateScene phase={step} />
				</FlowStage>
			</MobileFlowShell>
		</WebBrowserMockup>
	);
}

const EXTEND_STEPS = ['Audit', 'Isolate', 'Ship module', 'Test', 'Enable'];

function ExtendFlow() {
	const step = useMobileFlowStep(EXTEND_STEPS.length, 3000);

	return (
		<WebBrowserMockup url="platform.acme.com">
			<MobileFlowShell step={step} labels={EXTEND_STEPS}>
				<FlowStage>
					<WebExtendScene phase={step} />
				</FlowStage>
			</MobileFlowShell>
		</WebBrowserMockup>
	);
}