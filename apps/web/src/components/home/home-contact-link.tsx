import type { ReactNode } from 'react';

export const HOME_CONTACT_SECTION_ID = 'home-contact';

type Props = {
	children: ReactNode;
	className?: string;
	onClick?: () => void;
};

/** On the homepage, primary CTAs scroll to the embedded inquiry form. */
export function HomeContactLink({ children, className, onClick }: Props) {
	return (
		<a className={className} href={`#${HOME_CONTACT_SECTION_ID}`} onClick={onClick}>
			{children}
		</a>
	);
}