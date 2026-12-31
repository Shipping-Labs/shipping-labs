/**
 * Markdown views of the site for AI agents: `/llms.txt`, and key pages when a request
 * sends `Accept: text/markdown` (see entry.server.tsx). Built from the same data the
 * pages render, so prices and services stay in step with the site.
 *
 * Prices follow the site rule: INR for visitors in India, USD for everyone else.
 */
import { visibleServiceClusters } from '@/data/mega-menu';
import { aiOpsOffer, entryOffers } from '@/data/entry-offers';
import { planningBands } from '@/data/catalog';
import { studioBooking, studioContact } from '@/data/site';
import type { VisitorCurrency } from '@/lib/visitor-currency';

type MarkdownArgs = { origin: string; currency: VisitorCurrency };

const url = (origin: string, path: string) => `${origin}${path}`;

function intro(): string {
	return [
		'# Shipping Labs',
		'',
		'> Shipping Labs is a software studio in Andheri, Mumbai. Our team builds AI automations and chatbots, custom software, web and mobile apps, and MVPs, and modernises older systems, for growing businesses in India and abroad. Fixed prices and dates are agreed before work starts, with weekly demos during the build.',
		'',
	].join('\n');
}

function offersSection({ currency }: MarkdownArgs): string {
	const price = (o: { usd: string; inr: string }) => (currency === 'INR' ? o.inr : o.usd);
	return [
		'## Ways to start (fixed price)',
		'',
		...entryOffers.map(o => `- **${o.title}** (${price(o)}): ${o.body}`),
		`- **${aiOpsOffer.title}** (${price(aiOpsOffer)}): ${aiOpsOffer.body}`,
		'',
	].join('\n');
}

function bandsSection({ currency }: MarkdownArgs): string {
	return [
		'## Price ranges for bigger builds',
		'',
		...planningBands.map(b => `- **${currency === 'INR' ? b.inr : b.range}**: ${b.label}`),
		'',
		'Typical timelines: a clickable prototype in about 1 week, a website in about 1 week, an MVP in 2–3 weeks. The exact price comes in a written proposal after a free call.',
		'',
	].join('\n');
}

function servicesSection({ origin }: MarkdownArgs): string {
	const lines = ['## Services', ''];
	for (const cluster of visibleServiceClusters()) {
		lines.push(`### ${cluster.label}`, '');
		for (const item of cluster.items) lines.push(`- [${item.title}](${url(origin, item.path)})`);
		lines.push('');
	}
	return lines.join('\n');
}

function contactSection({ origin }: MarkdownArgs): string {
	return [
		'## Contact',
		'',
		`- Email: ${studioContact.email}`,
		`- Phone / WhatsApp: ${studioContact.phoneDisplay}`,
		`- Location: ${studioContact.addressDisplay}`,
		`- Book a free 20-minute call or request a fixed quote: ${url(origin, '/contact')}`,
		`- Fixed-price ways to start: ${url(origin, studioBooking.startPath)}`,
		'',
	].join('\n');
}

function keyPagesSection({ origin }: MarkdownArgs): string {
	const pages: Array<[string, string, string]> = [
		['Home', '/', 'What we build and how we work'],
		['Start here', '/start', 'Fixed-price entry offers and demo builds'],
		['Services', '/services', 'All services'],
		['Pricing', '/pricing', 'Starter offers and price ranges'],
		['How we work', '/how-it-works', 'From first call to launch'],
		['About', '/about', 'The studio'],
		['Products', '/products', 'Our own products'],
		['FAQ', '/faq', 'Common questions'],
		['Contact', '/contact', 'Book a call or send an inquiry'],
	];
	return ['## Key pages', '', ...pages.map(([name, path, note]) => `- [${name}](${url(origin, path)}): ${note}`), ''].join('\n');
}

function optionalSection({ origin }: MarkdownArgs): string {
	return [
		'## Optional',
		'',
		`- [Privacy policy](${url(origin, '/privacy')})`,
		`- [Terms](${url(origin, '/terms')})`,
		`- [Sitemap](${url(origin, '/sitemap.xml')})`,
		'',
	].join('\n');
}

/** Full site summary in the llms.txt format (llmstxt.org). */
export function llmsTxt(args: MarkdownArgs): string {
	return [
		intro(),
		keyPagesSection(args),
		offersSection(args),
		bandsSection(args),
		servicesSection(args),
		contactSection(args),
		optionalSection(args),
	].join('\n');
}

/** Markdown for a page path, or null when the page has no Markdown view (HTML is served). */
export function pageMarkdown(pathname: string, args: MarkdownArgs): string | null {
	const path = pathname.replace(/\/+$/, '') || '/';
	switch (path) {
		case '/':
			return llmsTxt(args);
		case '/start':
			return [
				'# Start here: fixed-price AI automation',
				'',
				'Take one repetitive job off your team. Lead follow-up, invoice entry, inbox sorting, weekly reports: we make one job run by itself in about two weeks, at a fixed price.',
				'',
				offersSection(args),
				contactSection(args),
			].join('\n');
		case '/pricing':
			return ['# Pricing — Shipping Labs', '', offersSection(args), bandsSection(args), contactSection(args)].join('\n');
		case '/services':
			return ['# Services — Shipping Labs', '', servicesSection(args), contactSection(args)].join('\n');
		case '/contact':
			return ['# Contact Shipping Labs', '', contactSection(args)].join('\n');
		default:
			return null;
	}
}

/** True when the client prefers Markdown (explicitly lists text/markdown). */
export function wantsMarkdown(request: Request): boolean {
	const accept = request.headers.get('accept') ?? '';
	return /(^|,)\s*text\/markdown\b/i.test(accept);
}
