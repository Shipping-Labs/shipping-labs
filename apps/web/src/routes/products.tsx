import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import type { Route } from './+types/products';
import { seo } from '@/lib/seo';
import { socialImage } from '@/data/site';
import { PageIntro } from '@/components/page-intro';
import { ContactCallout } from '@/components/contact-callout';
import { CHATKEEP_PATH, chatkeepIsLive } from '@/components/chatkeep/launch';
import { LS_MIGRATION_PATH } from '@/components/ls-migration/config';

/** Our own products. Add an entry here when a new one gets a page. */
const products = [
	{
		to: CHATKEEP_PATH,
		name: 'ChatKeep',
		kind: 'Chrome extension',
		status: () => (chatkeepIsLive() ? 'Available' : 'Waitlist open'),
		body: 'Saves every ChatGPT, Claude and Gemini chat as a file in your own folder or Obsidian vault. Runs on your computer, no account.',
		cta: () => (chatkeepIsLive() ? 'See ChatKeep' : 'Join the waitlist'),
	},
	{
		to: LS_MIGRATION_PATH,
		name: 'Lemon Squeezy migration',
		kind: 'Done-for-you service',
		status: () => 'Until 31 March 2027',
		body: 'Lemon Squeezy stops payments on 31 March 2027. We move your subscriptions, license keys and files, and fix the license checks in your app.',
		cta: () => 'See packages',
	},
];

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'Products by Shipping Labs',
			description:
				'Small, focused software we build and sell ourselves: ChatKeep for backing up your AI chats, and done-for-you Lemon Squeezy migrations.',
			image: socialImage,
		},
	);
}

export default function ProductsPage() {
	return (
		<>
			<PageIntro
				label="PRODUCTS"
				title="Software we build for ourselves, and you."
				description="Besides client work, we make small, focused tools. Each one solves one problem well and respects your data."
			/>
			<section className="section catalog-section">
				<div className="related-grid">
					{products.map(product => (
						<Link key={product.to} className="related-card" to={product.to}>
							<span className="micro-label">
								{product.kind.toUpperCase()} · {product.status().toUpperCase()}
							</span>
							<strong>{product.name}</strong>
							<p>{product.body}</p>
							<span className="text-link">
								{product.cta()} <ArrowUpRight size={16} />
							</span>
						</Link>
					))}
				</div>
			</section>
			<ContactCallout />
		</>
	);
}
