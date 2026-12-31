import { analyticsBootstrapScript, gtmContainerScript } from '@/lib/analytics';

/** Google tags for <head>: consent bootstrap first, then GTM and/or GA4. Nothing without an ID. */
export function GoogleAnalyticsTags({
	measurementId,
	containerId,
}: {
	measurementId: string | null | undefined;
	containerId: string | null | undefined;
}) {
	const ga = measurementId ?? null;
	const gtm = containerId ?? null;
	if (!ga && !gtm) return null;
	return (
		<>
			<script dangerouslySetInnerHTML={{ __html: analyticsBootstrapScript({ measurementId: ga, containerId: gtm }) }} />
			{gtm ? <script dangerouslySetInnerHTML={{ __html: gtmContainerScript(gtm) }} /> : null}
			{ga ? <script async src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} /> : null}
		</>
	);
}

/** GTM fallback for visitors without JavaScript (start of <body>). */
export function GoogleTagManagerNoscript({ containerId }: { containerId: string | null | undefined }) {
	if (!containerId) return null;
	return (
		<noscript>
			<iframe
				src={`https://www.googletagmanager.com/ns.html?id=${containerId}`}
				height="0"
				width="0"
				style={{ display: 'none', visibility: 'hidden' }}
				title="Google Tag Manager"
			/>
		</noscript>
	);
}
