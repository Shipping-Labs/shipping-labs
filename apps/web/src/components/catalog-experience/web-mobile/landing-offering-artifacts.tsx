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
	WebAdLpMatch,
	WebBlockLibrary,
	WebCroPanel,
	WebLaunchScene,
	WebCmsViz,
	WebSpeedScene,
} from '@/components/catalog-experience/web-mobile/offering-ui-primitives';

const panel = {
	initial: { opacity: 0, y: 12, scale: 0.98 },
	animate: { opacity: 1, y: 0, scale: 1 },
	exit: { opacity: 0, y: -8, scale: 0.98 },
	transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
};

export function LandingOfferingArtifact({ offeringId }: { offeringId: string }) {
	return (
		<AnimatePresence mode="wait">
			<motion.div key={offeringId} className="cxp-wm-artifact cxp-wm-artifact--wide" {...panel}>
				{offeringId === 'campaign' && <CampaignFlow />}
				{offeringId === 'launch' && <LaunchFlow />}
				{offeringId === 'template' && <TemplateFlow />}
				{offeringId === 'cro' && <CroFlow />}
				{offeringId === 'speed' && <SpeedFlow />}
			</motion.div>
		</AnimatePresence>
	);
}

const CAMP_STEPS = ['Ad click', 'UTM match', 'Headline', 'Form', 'CRM event'];

function CampaignFlow() {
	const step = useMobileFlowStep(CAMP_STEPS.length, 2800);

	return (
		<WebBrowserMockup url="acme.com/offer">
			<MobileFlowShell step={step} labels={CAMP_STEPS}>
				<FlowStage>
					<WebAdLpMatch phase={Math.min(step, 3)} />
					{step === 4 && (
						<>
							<ServerToAppSync active />
							<div className="cxp-ui-launch cxp-ui-launch--sm">
								<Check size={22} aria-hidden />
								<span>Lead in CRM</span>
							</div>
						</>
					)}
				</FlowStage>
			</MobileFlowShell>
		</WebBrowserMockup>
	);
}

const LAUNCH_STEPS = ['Teaser', 'Waitlist', 'Countdown', 'Checkout', 'Ship'];

function LaunchFlow() {
	const step = useMobileFlowStep(LAUNCH_STEPS.length, 3000);

	return (
		<WebBrowserMockup url="acme.com/launch">
			<MobileFlowShell step={step} labels={LAUNCH_STEPS}>
				<FlowStage>
					<WebLaunchScene phase={step} />
				</FlowStage>
			</MobileFlowShell>
		</WebBrowserMockup>
	);
}

const TPL_STEPS = ['Pick block', 'Clone', 'Edit', 'Preview', 'Publish'];

function TemplateFlow() {
	const step = useMobileFlowStep(TPL_STEPS.length, 2600);

	return (
		<WebBrowserMockup url="templates.acme.com">
			<MobileFlowShell step={step} labels={TPL_STEPS}>
				<FlowStage>
					{step < 4 ? (
						<WebBlockLibrary lit={Math.min(step, 5)} />
					) : (
						<WebCmsViz published />
					)}
				</FlowStage>
			</MobileFlowShell>
		</WebBrowserMockup>
	);
}

const CRO_STEPS = ['Hypothesis', 'Variant B', 'Traffic', 'Measure', 'Winner'];

function CroFlow() {
	const step = useMobileFlowStep(CRO_STEPS.length, 2800);

	return (
		<WebBrowserMockup url="acme.com/test">
			<MobileFlowShell step={step} labels={CRO_STEPS}>
				<FlowStage>
					<WebCroPanel phase={step} />
					{step >= 4 && (
						<div className="cxp-ui-cro-win">
							<Check size={18} aria-hidden />
							<span>Winner: Variant B</span>
						</div>
					)}
				</FlowStage>
			</MobileFlowShell>
		</WebBrowserMockup>
	);
}

const SPEED_STEPS = ['Audit', 'Images', 'JS budget', 'LCP', 'Green'];
const SPEED_SCORES = [62, 70, 78, 88, 96];

function SpeedFlow() {
	const step = useMobileFlowStep(SPEED_STEPS.length, 2400);
	const score = SPEED_SCORES[step] ?? 96;

	return (
		<WebBrowserMockup url="acme.com/campaign">
			<MobileFlowShell step={step} labels={SPEED_STEPS}>
				<FlowStage>
					<WebSpeedScene phase={step} score={score} />
				</FlowStage>
			</MobileFlowShell>
		</WebBrowserMockup>
	);
}