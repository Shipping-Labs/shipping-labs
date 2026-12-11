import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { Brand } from '@/components/brand';
import { archivedCatalogHubs, coreMegaMenus } from '@/data/mega-menu';
import { showArchivedCatalogInUI } from '@/lib/archived-catalog';

export function SiteFooter() {
	const showArchived = showArchivedCatalogInUI();

	return (
		<footer className="site-footer">
			<div className="footer-top footer-columns">
				<div className="footer-brand">
					<Link to="/">
						<Brand />
					</Link>
					<p>
						Software studio for web, mobile, AI and cloud.
						<br />
						Code you own. Straightforward delivery.
					</p>
					{showArchived ? (
						<Link className="text-link" to="/archive/v1" style={{ marginTop: 20 }}>
							Archived menus &amp; pages <ArrowUpRight size={16} />
						</Link>
					) : null}
				</div>

				{coreMegaMenus.map(menu => (
					<div key={menu.id} className="footer-column">
						<span className="micro-label">{menu.label.toUpperCase()}</span>
						<Link to={menu.to}>All {menu.label.toLowerCase()}</Link>
						{menu.columns
							.flat()
							.flatMap(group =>
								group.links.slice(0, 4).map(link => (
									<Link key={link.to} to={link.to}>
										{link.label}
									</Link>
								)),
							)
							.slice(0, 8)}
					</div>
				))}

				<div className="footer-column">
					{showArchived ? (
						<>
							<span className="micro-label">ARCHIVED</span>
							{archivedCatalogHubs.map(hub => (
								<Link key={hub.to} to={hub.to}>
									{hub.label}
								</Link>
							))}
						</>
					) : null}
					<span className="micro-label" style={{ marginTop: showArchived ? 16 : 0 }}>
						COMPANY
					</span>
					<Link to="/about">About</Link>
					<Link to="/faq">FAQ</Link>
					<Link to="/careers">Careers</Link>
					<Link to="/sitemap">Sitemap</Link>
				</div>
			</div>

			<div className="footer-bottom">
				<span>© 2026 Shipping Labs</span>
				<p>
					<Link to="/privacy">Privacy</Link> / <Link to="/terms">Terms</Link> /{' '}
					<Link to="/refund-policy">Refunds</Link>
				</p>
				<a className="instagram" href="https://instagram.com/shipping.labs" target="_blank" rel="noreferrer">
					Instagram @shipping.labs
				</a>
			</div>
		</footer>
	);
}