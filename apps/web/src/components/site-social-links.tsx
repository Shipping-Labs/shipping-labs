import type { StudioSocialLink } from '@/data/site';
import { visibleStudioSocialLinks } from '@/data/site';
import {
	FacebookIconFilled,
	InstagramIconFilled,
	WhatsAppIconFilled,
} from '@/components/social/social-brand-icons';

type Props = {
	className?: string;
	variant?: 'footer' | 'inline' | 'icons';
};

const SOCIAL_ICONS = {
	instagram: InstagramIconFilled,
	whatsapp: WhatsAppIconFilled,
	facebook: FacebookIconFilled,
} as const;

function SocialAnchor({
	link,
	showLabel = false,
}: {
	link: StudioSocialLink;
	showLabel?: boolean;
}) {
	const Icon = SOCIAL_ICONS[link.id];
	return (
		<a
			href={link.href}
			target="_blank"
			rel="noopener noreferrer"
			title={link.label}
			className="site-social-link"
		>
			<Icon size={showLabel ? 16 : 18} />
			{showLabel ? <span>{link.label}</span> : <span className="sr-only">{link.label}</span>}
		</a>
	);
}

export function SiteSocialLinks({ className = '', variant = 'footer' }: Props) {
	const links = visibleStudioSocialLinks();
	const showLabel = variant === 'inline';
	const navClass =
		variant === 'inline'
			? 'site-social-links site-social-links--inline'
			: 'site-social-links site-social-links--icons';

	const content = links.map(link => (
		<SocialAnchor key={link.id} link={link} showLabel={showLabel} />
	));

	if (variant === 'inline') {
		return <span className={`${navClass} ${className}`.trim()}>{content}</span>;
	}

	return (
		<nav className={`${navClass} ${className}`.trim()} aria-label="Social">
			{content}
		</nav>
	);
}