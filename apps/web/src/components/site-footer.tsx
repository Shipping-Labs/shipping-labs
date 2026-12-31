import { Link, useRouteLoaderData } from 'react-router';
import { openConsentSettings } from '@/lib/analytics';
import { Brand } from '@/components/brand';
import { SiteSocialLinks } from '@/components/site-social-links';
import { visibleServiceClusters } from '@/data/mega-menu';
import {
	liveFooterCompanyLinks,
	liveFooterLegalLinks,
	studioBooking,
	studioContact,
} from '@/data/site';
import { mailtoHref } from '@/lib/contact-links';
import { ProposalFormLink } from '@/components/contact/proposal-form-link';
import { BookCallButton } from '@/components/calendly/book-call-button';
import { ArrowUpRight } from 'lucide-react';

export function SiteFooter() {
	const serviceClusters = visibleServiceClusters();
	const root = useRouteLoaderData('root') as
		| { gaMeasurementId?: string | null; gtmContainerId?: string | null }
		| undefined;
	const analyticsOn = Boolean(root?.gaMeasurementId || root?.gtmContainerId);

	return (
		<footer className="site-footer">
			<div className="footer-top footer-columns">
				<div className="footer-brand">
					<Link to="/">
						<Brand />
					</Link>
					<p className="footer-tagline">
						Software products, AI automation and modernisation.
						<br />
						Built to launch faster, save hours and grow your business.
					</p>
					<p className="footer-contact-line">
						<a href={mailtoHref({ email: studioContact.email })}>{studioContact.email}</a>
					</p>
				</div>

				{serviceClusters.map(cluster => (
					<div key={cluster.anchor} className="footer-column">
						<span className="micro-label">{cluster.label.toUpperCase()}</span>
						<Link to={cluster.anchor}>All {cluster.label.toLowerCase()}</Link>
						{cluster.items.slice(0, 5).map(item => (
							<Link key={item.path} to={item.path}>
								{item.title}
							</Link>
						))}
					</div>
				))}

				<div className="footer-column">
					<span className="micro-label">COMPANY</span>
					{liveFooterCompanyLinks.map(link => (
						<Link key={link.to} to={link.to}>
							{link.label}
						</Link>
					))}
					<span className="micro-label footer-legal-label">LEGAL</span>
					{liveFooterLegalLinks.map(link => (
						<Link key={link.to} to={link.to}>
							{link.label}
						</Link>
					))}
					<div className="footer-mini-ctas">
						<BookCallButton className="button primary footer-cta-btn">
							{studioBooking.bookCtaLabel} <ArrowUpRight size={16} />
						</BookCallButton>
						<ProposalFormLink className="button secondary footer-cta-btn" showArrow={false} />
					</div>
				</div>
			</div>

			<div className="footer-bottom">
				<span>© 2026 Shipping Labs</span>
				<p className="footer-legal-inline">
					{liveFooterLegalLinks.map((link, index) => (
						<span key={link.to}>
							{index > 0 ? ' · ' : null}
							<Link to={link.to}>{link.label}</Link>
						</span>
					))}
					{analyticsOn ? (
						<span>
							{' · '}
							<button type="button" className="footer-cookie-settings" onClick={openConsentSettings}>
								Cookie settings
							</button>
						</span>
					) : null}
				</p>
				<SiteSocialLinks variant="icons" />
			</div>
		</footer>
	);
}