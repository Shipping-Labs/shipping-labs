import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { useCalendlyUrl } from '@/hooks/use-calendly-url';

type Props = {
	className?: string;
	children: ReactNode;
	fallbackTo?: string;
};

export function BookCallInlineLink({ className = 'inline-link', children, fallbackTo = '/contact' }: Props) {
	const schedulingUrl = useCalendlyUrl();

	if (!schedulingUrl) {
		return (
			<Link className={className} to={fallbackTo}>
				{children}
			</Link>
		);
	}

	return (
		<a className={className} href={schedulingUrl} target="_blank" rel="noopener noreferrer">
			{children}
		</a>
	);
}