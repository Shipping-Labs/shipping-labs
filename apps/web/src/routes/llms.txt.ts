import type { Route } from './+types/llms.txt';
import { llmsTxt } from '@/lib/agent-markdown.server';
import { siteOrigin } from '@/lib/site-origin.server';
import { currencyFromRequest } from '@/lib/visitor-currency';

/** Site summary for AI agents (llmstxt.org). */
export function loader({ request }: Route.LoaderArgs) {
	const body = llmsTxt({ origin: siteOrigin(request), currency: currencyFromRequest(request) ?? 'USD' });
	return new Response(body, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=3600',
			Vary: 'CF-IPCountry',
		},
	});
}
