import { whatsappUrl } from '@/lib/contact-links';
import { studioContact, visibleStudioSocialLinks } from '@/data/site';

type Props = {
	className?: string;
	variant?: 'footer' | 'inline';
};

export function SiteSocialLinks({ className = '', variant = 'footer' }: Props) {
	const links = visibleStudioSocialLinks();
	const whatsapp = {
		label: 'WhatsApp',
		href: whatsappUrl({ phone: studioContact.phone }),
		display: studioContact.phoneDisplay,
	};

	if (variant === 'inline') {
		return (
			<span className={className}>
				{links.map((link, index) => (
					<span key={link.id}>
						{index > 0 ? ' · ' : null}
						<a href={link.href} target="_blank" rel="noopener noreferrer">
							{link.display}
						</a>
					</span>
				))}
				{links.length ? ' · ' : null}
				<a href={whatsapp.href} target="_blank" rel="noopener noreferrer">
					WhatsApp {whatsapp.display}
				</a>
			</span>
		);
	}

	return (
		<nav className={`site-social-links ${className}`.trim()} aria-label="Social and messaging">
			{links.map(link => (
				<a key={link.id} href={link.href} target="_blank" rel="noopener noreferrer">
					{link.display}
				</a>
			))}
			<a href={whatsapp.href} target="_blank" rel="noopener noreferrer">
				WhatsApp
			</a>
		</nav>
	);
}