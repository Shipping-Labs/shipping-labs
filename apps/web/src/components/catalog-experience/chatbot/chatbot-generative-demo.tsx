import { ProductAssistantMockup } from '@/components/catalog-experience/sections/mockups/product-assistant-mockup';

/** Same chat shell as AI Automation Studio — embedded on the chatbot services tab. */
export function ChatbotGenerativeDemo() {
	return (
		<ProductAssistantMockup
			variant="embed"
			scenarioId="chatbot-knowledge"
			assistantTitle="Knowledge assistant"
			assistantSub="Grounded on your docs"
			composerPlaceholder="Ask about policies, billing, or product…"
		/>
	);
}