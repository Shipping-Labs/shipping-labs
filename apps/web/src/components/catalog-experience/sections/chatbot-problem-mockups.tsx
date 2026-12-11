import { GenericProblemPanel } from '@/components/catalog-experience/sections/generic-problem-panel';
import { LeadInboxMockup } from '@/components/catalog-experience/sections/mockups/lead-inbox-mockup';
import { ProductAssistantMockup } from '@/components/catalog-experience/sections/mockups/product-assistant-mockup';
import { SupportInboxMockup } from '@/components/catalog-experience/sections/mockups/support-inbox-mockup';
import { ProblemPanelLayout } from '@/components/catalog-experience/sections/mockups/problem-panel-layout';

function ChatbotChannelsMockup() {
	return (
		<ProblemPanelLayout
			summary={
				<>
					One knowledge base powers{' '}
					<span className="cxp-problem-hl cxp-problem-hl--accent">web, WhatsApp, and in-app</span>—support sees a
					single queue and history, <span className="cxp-problem-hl">not three silos</span>.
				</>
			}
		>
			<div className="cxp-demo-surface cxp-demo-channels">
				<div className="cxp-demo-head">
					<span className="cxp-demo-head-title">Unified inbox</span>
					<span className="cxp-demo-head-status is-live">3 channels</span>
				</div>
				<div className="cxp-channels-row">
					<span className="cxp-channels-pill on">Website</span>
					<span className="cxp-channels-pill on">WhatsApp</span>
					<span className="cxp-channels-pill on">In-app</span>
				</div>
				<ul className="cxp-channels-queue">
					<li>
						<strong>WhatsApp</strong>
						<span>Order #4821 — where is my shipment?</span>
						<em>Bot answered · 2m ago</em>
					</li>
					<li>
						<strong>Website</strong>
						<span>Pricing for 50 seats?</span>
						<em>Handoff to sales · now</em>
					</li>
					<li>
						<strong>In-app</strong>
						<span>How do I reset API keys?</span>
						<em>Resolved from docs · 8m ago</em>
					</li>
				</ul>
			</div>
		</ProblemPanelLayout>
	);
}

export function ChatbotProblemMockup({ id, summary, title }: { id: string; summary: string; title: string }) {
	switch (id) {
		case 'repeat-questions':
		case 'after-hours':
			return <ProductAssistantMockup />;
		case 'handoff':
			return <SupportInboxMockup />;
		case 'channels':
			return <ChatbotChannelsMockup />;
		case 'leads':
			return <LeadInboxMockup />;
		default:
			return <GenericProblemPanel title={title} summary={summary} />;
	}
}