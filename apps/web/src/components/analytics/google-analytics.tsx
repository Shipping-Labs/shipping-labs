import { gtagBootstrapScript } from '@/lib/analytics';

/** GA4 tags for <head>. Renders nothing without a valid measurement ID. */
export function GoogleAnalyticsTags({ measurementId }: { measurementId: string | null | undefined }) {
	if (!measurementId) return null;
	return (
		<>
			<script dangerouslySetInnerHTML={{ __html: gtagBootstrapScript(measurementId) }} />
			<script async src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} />
		</>
	);
}
