import { useEffect } from 'react';
import { aiOpsOffer, entryOffers } from '@/data/entry-offers';
import { planningBands } from '@/data/catalog';
import { visibleServiceClusters } from '@/data/mega-menu';
import { studioBooking, studioContact } from '@/data/site';
import { currencyFromBrowser } from '@/lib/visitor-currency';

/**
 * WebMCP: read-only tools for in-browser AI agents (services, prices, contact options).
 * Nothing here submits data; the contact form is annotated separately and the visitor
 * still presses send. No-op in browsers without the API.
 */
type ToolResult = { content: Array<{ type: 'text'; text: string }> };
type Tool = {
	name: string;
	title: string;
	description: string;
	inputSchema?: object;
	annotations?: { readOnlyHint?: boolean };
	execute: () => ToolResult;
};
type ModelContext = {
	registerTool: (tool: Tool, options?: { signal?: AbortSignal }) => Promise<void> | void;
};

const text = (value: string): ToolResult => ({ content: [{ type: 'text', text: value }] });

function tools(origin: string): Tool[] {
	const inr = currencyFromBrowser() === 'INR';
	const price = (o: { usd: string; inr: string }) => (inr ? o.inr : o.usd);
	return [
		{
			name: 'get_services',
			title: 'Shipping Labs services',
			description:
				'Lists the services Shipping Labs offers (AI automation, chatbots, custom software, web and mobile apps, MVPs, modernisation) with page links.',
			inputSchema: { type: 'object', properties: {} },
			annotations: { readOnlyHint: true },
			execute: () =>
				text(
					visibleServiceClusters()
						.map(c => `${c.label}:\n${c.items.map(i => `- ${i.title}: ${origin}${i.path}`).join('\n')}`)
						.join('\n\n'),
				),
		},
		{
			name: 'get_pricing',
			title: 'Shipping Labs prices',
			description: 'Returns fixed-price starter offers and typical price ranges for bigger builds, in the visitor’s currency.',
			inputSchema: { type: 'object', properties: {} },
			annotations: { readOnlyHint: true },
			execute: () =>
				text(
					[
						'Ways to start (fixed price):',
						...entryOffers.map(o => `- ${o.title} (${price(o)}): ${o.body}`),
						`- ${aiOpsOffer.title} (${price(aiOpsOffer)}): ${aiOpsOffer.body}`,
						'',
						'Price ranges for bigger builds:',
						...planningBands.map(b => `- ${inr ? b.inr : b.range}: ${b.label}`),
						'',
						`Details: ${origin}/pricing`,
					].join('\n'),
				),
		},
		{
			name: 'get_contact_options',
			title: 'Contact Shipping Labs',
			description: 'Returns how to book a free 20-minute call, request a fixed quote, email or WhatsApp Shipping Labs.',
			inputSchema: { type: 'object', properties: {} },
			annotations: { readOnlyHint: true },
			execute: () =>
				text(
					[
						`Book a free call or send an inquiry: ${origin}/contact`,
						`Fixed-price ways to start: ${origin}${studioBooking.startPath}`,
						`Email: ${studioContact.email}`,
						`Phone / WhatsApp: ${studioContact.phoneDisplay}`,
						`Location: ${studioContact.addressDisplay}`,
					].join('\n'),
				),
		},
	];
}

export function WebMcpTools() {
	useEffect(() => {
		const doc = document as Document & { modelContext?: ModelContext };
		const nav = navigator as Navigator & { modelContext?: ModelContext };
		const context = doc.modelContext ?? nav.modelContext;
		if (!context?.registerTool) return;
		const controller = new AbortController();
		for (const tool of tools(window.location.origin)) {
			try {
				void Promise.resolve(context.registerTool(tool, { signal: controller.signal })).catch(() => {});
			} catch {
				// Already registered or unsupported: skip.
			}
		}
		return () => controller.abort();
	}, []);
	return null;
}
