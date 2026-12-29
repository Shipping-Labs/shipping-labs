import { useHydrated } from '@/hooks/use-hydrated';
import { currencyFromBrowser, type VisitorCurrency } from '@/lib/visitor-currency';

/**
 * One currency per visitor: INR in India, USD everywhere else.
 * Uses the server's geo-header guess when the host provides one; otherwise the
 * browser time zone after hydration (server render defaults to USD).
 */
export function useVisitorCurrency(serverCurrency: VisitorCurrency | null | undefined): VisitorCurrency {
	const hydrated = useHydrated();
	if (serverCurrency) return serverCurrency;
	return hydrated ? currencyFromBrowser() : 'USD';
}
