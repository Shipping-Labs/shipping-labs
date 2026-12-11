import { OfferingArtifactStage } from '@/components/catalog-experience/chatbot/chatbot-offering-artifacts';

export function ChatbotOfferingMockup({ id }: { id: string }) {
	return (
		<div className="cxp-offering-panel">
			<OfferingArtifactStage id={id} />
		</div>
	);
}