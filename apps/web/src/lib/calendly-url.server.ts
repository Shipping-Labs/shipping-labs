/** Normalize CALENDLY_SCHEDULING_URL from env (full URL or `org/event-type` path). */
export function normalizeCalendlyUrl(raw: string | undefined): string | null {
	const value = raw?.trim();
	if (!value) return null;
	if (/^https?:\/\//i.test(value)) return value;
	if (value.startsWith('calendly.com/')) return `https://${value}`;
	return `https://calendly.com/${value.replace(/^\//, '')}`;
}