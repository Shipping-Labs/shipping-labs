import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { studioBooking } from '@/data/site';
import { useCalendlyUrl } from '@/hooks/use-calendly-url';
import { trackEvent } from '@/lib/analytics';

type Props = {
	className?: string;
	children?: ReactNode;
	fallbackTo?: string;
	onClick?: () => void;
};

/** Primary booking CTA — opens Calendly in a new tab when configured, otherwise `/contact`. */
export function BookCallButton({
	className = 'button primary',
	children,
	fallbackTo = '/contact',
	onClick,
}: Props) {
	const schedulingUrl = useCalendlyUrl();
	const label = children ?? studioBooking.bookCtaLabel;
	const handleClick = () => {
		trackEvent('book_call_click', { cta_location: typeof window === 'undefined' ? '' : window.location.pathname });
		onClick?.();
	};

	if (!schedulingUrl) {
		return (
			<Link className={className} to={fallbackTo} onClick={handleClick}>
				{label}
			</Link>
		);
	}

	return (
		<a
			className={className}
			href={schedulingUrl}
			target="_blank"
			rel="noopener noreferrer"
			onClick={handleClick}
		>
			{label}
		</a>
	);
}