import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { openCalendlyPopup } from '@/lib/calendly.client';
import { useCalendlyUrl } from '@/hooks/use-calendly-url';

type Props = {
	className?: string;
	children: ReactNode;
	fallbackTo?: string;
};

/** Primary CTA — opens Calendly popup when configured, otherwise `/contact`. */
export function BookCallButton({ className = 'button primary', children, fallbackTo = '/contact' }: Props) {
	const schedulingUrl = useCalendlyUrl();

	if (!schedulingUrl) {
		return (
			<Link className={className} to={fallbackTo}>
				{children}
			</Link>
		);
	}

	return (
		<button
			type="button"
			className={className}
			onClick={() => {
				void openCalendlyPopup(schedulingUrl).catch(() => {
					window.location.assign(fallbackTo);
				});
			}}
		>
			{children}
		</button>
	);
}