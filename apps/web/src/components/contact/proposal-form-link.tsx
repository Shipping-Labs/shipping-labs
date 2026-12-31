import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { CONTACT_INQUIRY_FORM_ID, HOME_INQUIRY_FORM_ID } from '@/components/contact/inquiry-form-ids';
import { studioBooking } from '@/data/site';
import { trackEvent } from '@/lib/analytics';

type Props = {
	className?: string;
	children?: ReactNode;
	showArrow?: boolean;
	onClick?: () => void;
};

/** Scrolls to the home inquiry form on `/`, otherwise opens `/contact`. */
export function ProposalFormLink({
	className = 'button secondary',
	children,
	showArrow = true,
	onClick,
}: Props) {
	const { pathname } = useLocation();
	const label = children ?? studioBooking.formCtaLabel;
	const handleClick = () => {
		trackEvent('quote_click', { cta_location: pathname });
		onClick?.();
	};
	const formAnchor =
		pathname === '/' ? HOME_INQUIRY_FORM_ID : pathname === '/contact' ? CONTACT_INQUIRY_FORM_ID : null;

	if (formAnchor) {
		return (
			<a className={className} href={`#${formAnchor}`} onClick={handleClick}>
				{label}
				{showArrow ? <ArrowRight size={18} /> : null}
			</a>
		);
	}

	return (
		<Link className={className} to="/contact" onClick={handleClick}>
			{label}
			{showArrow ? <ArrowRight size={18} /> : null}
		</Link>
	);
}