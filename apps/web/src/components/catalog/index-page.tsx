import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { PageIntro } from '@/components/page-intro';
import { ContactCallout } from '@/components/contact-callout';
import { TrustBar } from '@/components/catalog/trust-bar';

export type IndexGroup = {
	label: string;
	anchor?: string;
	items: Array<{ title: string; path: string; angle?: string }>;
};

export function CatalogIndexPage({
	label,
	title,
	description,
	groups,
	introExtra,
}: {
	label: string;
	title: string;
	description: string;
	groups: IndexGroup[];
	introExtra?: React.ReactNode;
}) {
	return (
		<>
			<PageIntro label={label} title={title} description={description} />
			{introExtra}
			<section className="section catalog-section">
				{groups.map(group => (
					<div key={group.label} className="index-group" id={group.anchor?.replace(/^.*#/, '')}>
						<div className="section-heading">
							<div>
								<p className="eyebrow">{group.label.toUpperCase()}</p>
								<h2>{group.label}</h2>
							</div>
							<p>{group.items.length} pages</p>
						</div>
						<div className="index-list">
							{group.items.map((item, index) => (
								<Link key={item.path} className="index-row" to={item.path}>
									<span className="row-number">{String(index + 1).padStart(2, '0')}</span>
									<div>
										<h3>{item.title}</h3>
										{item.angle ? <p>{item.angle}</p> : null}
									</div>
									<span className="index-arrow">
										<ArrowUpRight size={18} />
									</span>
								</Link>
							))}
						</div>
					</div>
				))}
				<div className="catalog-index-trust">
					<TrustBar />
				</div>
			</section>
			<ContactCallout />
		</>
	);
}
