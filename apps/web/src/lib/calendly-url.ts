/** Normalize Calendly URL from env or `studioBooking.calendlySchedulingPath` (full URL or `org/event`). */
export function normalizeCalendlyUrl(raw: string | undefined | null): string | null {
	const value = raw?.trim();
	if (!value) return null;
	if (/^https?:\/\//i.test(value)) return value;
	if (value.startsWith('calendly.com/')) return `https://${value}`;
	return `https://calendly.com/${value.replace(/^\//, '')}`;
}