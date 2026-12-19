import { redirect } from 'react-router';
import type { Route } from './+types/refund-policy';

/** Refund rules are covered under Terms → Payments and cancellations. */
export function loader(_args: Route.LoaderArgs) {
	throw redirect('/terms#payments-and-cancellations', 301);
}

export default function RefundPolicyPage() {
	return null;
}