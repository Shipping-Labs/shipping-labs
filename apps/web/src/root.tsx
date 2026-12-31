import {
	data,
	isRouteErrorResponse,
	Links,
	Meta,
	Outlet,
	Scripts,
	ScrollRestoration,
	useRouteLoaderData,
} from 'react-router';
import type { Route } from './+types/root';
import stylesheet from '@/index.css?url';
import { studioAnalytics, studioBooking } from '@/data/site';
import { normalizeCalendlyUrl } from '@/lib/calendly-url';
import { siteOrigin } from '@/lib/site-origin.server';
import { HorizonsPreviewScripts } from './horizons-preview-scripts';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { GoogleAnalyticsTags, GoogleTagManagerNoscript } from '@/components/analytics/google-analytics';
import { ConsentBanner } from '@/components/analytics/consent-banner';
import { WebMcpTools } from '@/components/agents/webmcp-tools';
import { CONSENT_REQUIRED_REGIONS, normalizeContainerId, normalizeMeasurementId } from '@/lib/analytics';
import { countryFromRequest } from '@/lib/visitor-currency';

export const links: Route.LinksFunction = () => [
	{ rel: 'stylesheet', href: stylesheet, precedence: 'default' },
	{ rel: 'icon', href: '/favicon.ico', sizes: '16x16 32x32 48x48' },
	{ rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
	{ rel: 'icon', href: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
	{ rel: 'icon', href: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
	{ rel: 'apple-touch-icon', href: '/apple-touch-icon.png', sizes: '180x180' },
	{ rel: 'manifest', href: '/site.webmanifest' },
	{ rel: 'mask-icon', href: '/safari-pinned-tab.svg', color: '#5b6cff' },
	{ rel: 'preconnect', href: 'https://fonts.googleapis.com' },
	{
		rel: 'preconnect',
		href: 'https://fonts.gstatic.com',
		crossOrigin: 'anonymous',
	},
	{
		rel: 'stylesheet',
		href: 'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap',
	},
];

/**
 * Publishes the site's public origin, which `seo()` reads to build canonical and
 * `og:url` tags, and advertises the sitemap to crawlers that read response
 * headers rather than HTML.
 *
 * A `meta` export can only reach server data through `matches`, and the `headers`
 * export cannot see loader data at all, so both have to travel this way.
 */
export function loader({ request }: Route.LoaderArgs) {
	const origin = siteOrigin(request);
	const calendlySchedulingUrl =
		normalizeCalendlyUrl(process.env.CALENDLY_SCHEDULING_URL)
		?? normalizeCalendlyUrl(studioBooking.calendlySchedulingPath);

	const gaMeasurementId = normalizeMeasurementId(process.env.GA_MEASUREMENT_ID);
	const gtmEnv = process.env.GTM_CONTAINER_ID?.trim();
	const gtmContainerId = normalizeContainerId(gtmEnv ? gtmEnv : studioAnalytics.gtmContainerId);
	const country = countryFromRequest(request);
	const consentRegion = country
		? (CONSENT_REQUIRED_REGIONS as readonly string[]).includes(country)
		: null;

	return data(
		{ origin, calendlySchedulingUrl, gaMeasurementId, gtmContainerId, consentRegion },
		{ headers: { Link: `<${origin}/sitemap.xml>; rel="sitemap"; type="application/xml"` } },
	);
}

/**
 * A page route that exports `headers` replaces this one, so merge `parentHeaders`
 * there rather than returning only that route's own headers.
 */
export function headers({ loaderHeaders }: Route.HeadersArgs) {
	return loaderHeaders;
}

type RootData = {
	gaMeasurementId?: string | null;
	gtmContainerId?: string | null;
	consentRegion?: boolean | null;
};

export function Layout({ children }: { children: React.ReactNode }) {
	const root = useRouteLoaderData('root') as RootData | undefined;
	const gaMeasurementId = root?.gaMeasurementId ?? null;
	const gtmContainerId = root?.gtmContainerId ?? null;
	const analyticsOn = Boolean(gaMeasurementId || gtmContainerId);
	return (
		// suppressHydrationWarning absorbs attributes injected by browser extensions
		// and theme scripts before hydration; attribute-only, one element deep. Keep both.
		<html lang="en" suppressHydrationWarning>
			<head>
				<meta charSet="utf-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<meta name="theme-color" content="#05070a" />
				<meta name="msapplication-config" content="/browserconfig.xml" />
				<Meta />
				<Links />
				<HorizonsPreviewScripts />
				<GoogleAnalyticsTags measurementId={gaMeasurementId} containerId={gtmContainerId} />
			</head>
			<body suppressHydrationWarning>
				<GoogleTagManagerNoscript containerId={gtmContainerId} />
				<div id="root">{children}</div>
				<ConsentBanner enabled={analyticsOn} consentRegion={root?.consentRegion ?? null} />
				<ScrollRestoration />
				<Scripts />
			</body>
		</html>
	);
}

export default function App() {
	return <><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader/><main id="main-content"><Outlet /></main><SiteFooter/><WebMcpTools/></>;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
	const isClientErrorResponse = isRouteErrorResponse(error) && error.status < 500;

	if (import.meta.env.DEV && !isClientErrorResponse) {
		return null;
	}

	let message = 'Oops!';
	let details = 'An unexpected error occurred.';

	if (isRouteErrorResponse(error)) {
		message = error.status === 404 ? '404' : 'Error';
		details = error.status === 404 ? 'The requested page could not be found.' : error.statusText || details;
	}

	return (
		<main>
			<h1>{message}</h1>
			<p>{details}</p>
		</main>
	);
}
