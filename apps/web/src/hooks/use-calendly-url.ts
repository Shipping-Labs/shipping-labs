import { useRouteLoaderData } from 'react-router';

export function useCalendlyUrl(): string | null {
	const root = useRouteLoaderData('root') as { calendlySchedulingUrl?: string | null } | undefined;
	return root?.calendlySchedulingUrl ?? null;
}