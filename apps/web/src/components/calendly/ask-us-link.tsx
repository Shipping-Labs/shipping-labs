import type { ReactNode } from 'react';
import { Link } from 'react-router';

type Props = {
	className?: string;
	children: ReactNode;
};

/** Secondary CTA — contact form first (no calendar). */
export function AskUsLink({ className = 'button secondary', children }: Props) {
	return (
		<Link className={className} to="/contact?intent=question">
			{children}
		</Link>
	);
}