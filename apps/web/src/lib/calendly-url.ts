import { studioBooking } from '@/data/site';

/** Normalize Calendly URL from env or `studioBooking.calendlySchedulingPath` (full URL or `org/event`). */
export function normalizeCalendlyUrl(raw: string | undefined | null): string | null {
	const value = raw?.trim();
	if (!value) return null;
	if (/^https?:\/\//i.test(value)) return value;
	if (value.startsWith('calendly.com/')) return `https://${value}`;
	return `https://calendly.com/${value.replace(/^\//, '')}`;
}

/** URL for booking CTAs — env/root override, then `site.ts`. */
export function defaultCalendlySchedulingUrl(loaderValue?: string | null): string | null {
	return (
		normalizeCalendlyUrl(loaderValue)
		?? normalizeCalendlyUrl(studioBooking.calendlySchedulingPath)
	);
}