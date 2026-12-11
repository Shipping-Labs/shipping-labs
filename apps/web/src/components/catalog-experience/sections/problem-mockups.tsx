import type { ProblemId } from '@/data/catalog/flagships/ai-development';
import { SupportInboxMockup } from '@/components/catalog-experience/sections/mockups/support-inbox-mockup';
import { InvoiceCaptureMockup } from '@/components/catalog-experience/sections/mockups/invoice-capture-mockup';
import { ProductAssistantMockup } from '@/components/catalog-experience/sections/mockups/product-assistant-mockup';
import { StaffKnowledgeMockup } from '@/components/catalog-experience/sections/mockups/staff-knowledge-mockup';
import { LeadInboxMockup } from '@/components/catalog-experience/sections/mockups/lead-inbox-mockup';

export function ProblemMockup({ id, summary: _summary }: { id: ProblemId; summary: string }) {
	switch (id) {
		case 'invoices':
			return <InvoiceCaptureMockup />;
		case 'claims':
			return <SupportInboxMockup />;
		case 'answers':
			return <ProductAssistantMockup />;
		case 'knowledge':
			return <StaffKnowledgeMockup />;
		case 'leads':
			return <LeadInboxMockup />;
		default:
			return null;
	}
}