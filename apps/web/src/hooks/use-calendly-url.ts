import { useRouteLoaderData } from 'react-router';
import { defaultCalendlySchedulingUrl } from '@/lib/calendly-url';

export function useCalendlyUrl(): string | null {
	const root = useRouteLoaderData('root') as { calendlySchedulingUrl?: string | null } | undefined;
	return defaultCalendlySchedulingUrl(root?.calendlySchedulingUrl);
}