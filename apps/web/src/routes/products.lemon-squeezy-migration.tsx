import { Link } from 'react-router';
import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Minus, TriangleAlert } from 'lucide-react';
import type { Route } from './+types/products.lemon-squeezy-migration';
import { seo, siteOriginFrom } from '@/lib/seo';
import { socialImage, studioContact } from '@/data/site';
import { FaqList } from '@/components/catalog/faq-list';
import { BookCallButton } from '@/components/calendly/book-call-button';
import { LsCountdown } from '@/components/ls-migration/countdown';
import { LS_MIGRATION_PATH, lsMigration } from '@/components/ls-migration/config';
import '@/components/ls-migration/ls-migration.css';

const moves = [
	'Customer list and order history',
	'License keys, usually with activation limits',
	'Products and prices, rebuilt by hand or by script',
	'Card subscriptions, where the new provider can import them',
];

const breaks = [
	'License checks in your app that call Lemon Squeezy’s API',
	'Buy buttons and checkout links on your site, docs and emails',
	'Download links your customers bookmarked',
	'Webhooks that grant access, send onboarding or post to Discord',
	'Affiliate links, since Stripe Managed Payments has no affiliates',
	'PayPal subscriptions, which no provider can move',
];

type Cell = boolean | string;
const packages = [
	{ name: 'Downloads', price: '$299', for: 'Ebooks, templates, assets' },
	{ name: 'Software', price: '$699', for: 'Apps and plugins with license keys', featured: true },
	{ name: 'Full', price: '$1,500+', for: 'Several products, affiliates, integrations' },
];
const rows: { label: string; cells: [Cell, Cell, Cell] }[] = [
	{ label: 'Full export and backup of your store', cells: [true, true, true] },
	{ label: 'Products, files and new checkout links', cells: [true, true, true] },
	{ label: 'Customer announcement emails', cells: [true, true, true] },
	{ label: 'Subscriptions moved', cells: [false, true, true] },
	{ label: 'License keys moved, activations kept', cells: [false, true, true] },
	{ label: 'License-check code rewritten and tested', cells: [false, '1 app', 'Every app'] },
	{ label: 'Affiliates, webhooks, Discord and email integrations', cells: [false, false, true] },
	{ label: 'Fixes after go-live', cells: ['7 days', '14 days', '30 days'] },
];

const steps = [
	{ title: 'Migration check', body: 'A 15-minute call. Show us your store and app. You get a fixed quote and a date the same day.' },
	{ title: 'Export and backup', body: 'A complete copy of customers, subscriptions, keys, activations and files, so nothing is lost.' },
	{ title: 'Set up the new provider', body: 'Polar, Creem, Freemius, Dodo or Paddle, whichever fits your product and country.' },
	{ title: 'Rewrite license checks', body: 'Your app’s activation code moved to the new provider, on a branch you review, tested with real keys.' },
	{ title: 'Switch over', body: 'New checkout links everywhere, a customer email ready to send, the old store kept as a fallback.' },
];

const faqs = [
	{
		q: 'Which provider should I move to?',
		a: 'It depends on what you sell and where you live. Polar and Creem suit SaaS and apps with license keys. Freemius suits WordPress plugins and themes. Dodo works for sellers in India and much of Asia. Stripe Managed Payments is Lemon Squeezy’s suggestion, but it has no license keys, file delivery or affiliates. The migration check ends with a recommendation.',
	},
	{
		q: 'What happens to my PayPal subscribers?',
		a: 'No provider can move a PayPal subscription. Those customers have to subscribe again on the new checkout. We write the email for them and give them a direct link, so the drop-off stays small.',
	},
	{
		q: 'Will my customers need new license keys?',
		a: 'Usually not. Most providers import existing keys with their activation limits. Where a provider can’t keep a key format, your app gets a one-time key swap that customers don’t notice.',
	},
	{
		q: 'Do you need access to my code?',
		a: 'For the Software and Full packages, yes: read access to the code that handles licensing. Every change goes on a branch for you to review and merge. Downloads migrations need no code access.',
	},
	{
		q: 'How do you handle my customer data?',
		a: 'Only the access the migration needs, used only for the migration. Exports stay encrypted and are deleted once you sign off. API keys are yours to revoke the moment we finish.',
	},
	{
		q: 'What if it isn’t done in time?',
		a: 'If your migration isn’t live by 25 March, you get every cent back. We take on a limited number of migrations at once so that doesn’t happen.',
	},
];

export function meta({ matches, location }: Route.MetaArgs) {
	const origin = siteOriginFrom(matches);
	const url = `${origin}${LS_MIGRATION_PATH}`;
	return seo(
		{ matches, location },
		{
			title: 'Lemon Squeezy Migration, Done for You Before 31 March 2027',
			description:
				'Fixed-price Lemon Squeezy migrations: subscriptions, license keys, files and your app’s license-check code moved to Polar, Creem, Freemius or Dodo and tested before the cutoff.',
			image: socialImage,
			path: LS_MIGRATION_PATH,
			jsonLd: [
				{
					'@context': 'https://schema.org',
					'@type': 'Service',
					name: 'Lemon Squeezy migration',
					url,
					serviceType: 'Payment provider migration',
					provider: { '@type': 'Organization', name: 'Shipping Labs', url: origin || undefined },
					areaServed: 'Worldwide',
					offers: packages.map(p => ({
						'@type': 'Offer',
						name: p.name,
						price: p.price.replace(/[^0-9]/g, ''),
						priceCurrency: 'USD',
					})),
				},
				{
					'@context': 'https://schema.org',
					'@type': 'FAQPage',
					mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
				},
				{
					'@context': 'https://schema.org',
					'@type': 'BreadcrumbList',
					itemListElement: [
						{ '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
						{ '@type': 'ListItem', position: 2, name: 'Products', item: `${origin}/products` },
						{ '@type': 'ListItem', position: 3, name: 'Lemon Squeezy migration', item: url },
					],
				},
			],
		},
	);
}

function Rise({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
	const reduced = useReducedMotion();
	return (
		<motion.div
			className={className}
			initial={reduced ? false : { opacity: 0, y: 24 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.2 }}
			transition={{ duration: 0.6, delay, ease: [0.2, 0.7, 0.2, 1] }}
		>
			{children}
		</motion.div>
	);
}

function TableCell({ value }: { value: Cell }) {
	if (value === true) return <Check size={16} aria-label="Yes" className="lsm-yes" />;
	if (value === false) return <Minus size={16} aria-label="No" className="lsm-no" />;
	return <span>{value}</span>;
}

function BookButton({ label = 'Book a 15-minute migration check' }: { label?: string }) {
	return (
		<BookCallButton className="button primary">
			{label} <ArrowUpRight size={16} />
		</BookCallButton>
	);
}

export default function LemonSqueezyMigrationPage() {
	const reduced = useReducedMotion();
	return (
		<div className="lsm-page">
			<nav className="lsm-crumbs" aria-label="Breadcrumb">
				<Link to="/">Home</Link>
				<span aria-hidden="true">/</span>
				<Link to="/products">Products</Link>
				<span aria-hidden="true">/</span>
				<span aria-current="page">Lemon Squeezy migration</span>
			</nav>

			<section className="lsm-hero">
				<div>
					<p className="eyebrow lsm-in">
						<span className="status-dot" />
						DONE-FOR-YOU MIGRATION · FIXED PRICE
					</p>
					<h1 className="lsm-in" style={{ animationDelay: '100ms' }}>
						Move off Lemon Squeezy before your license checks stop working.
					</h1>
					<p className="lsm-lede lsm-in" style={{ animationDelay: '250ms' }}>
						Lemon Squeezy stops processing payments on 31 March 2027. We move your subscriptions, license keys and files
						to the provider you pick, rewrite the license-check code in your app, and test it with real keys.
					</p>
					<div className="lsm-cta-row lsm-in" style={{ animationDelay: '400ms' }}>
						<BookButton />
						<a className="button secondary" href="#packages">
							See prices
						</a>
					</div>
				</div>
				<div className="lsm-in" style={{ animationDelay: '300ms' }}>
					<LsCountdown />
				</div>
			</section>

			<section className="section catalog-section">
				<Rise className="section-heading">
					<div>
						<p className="eyebrow">WHAT BREAKS</p>
						<h2>The import tools move your data. Your app still breaks.</h2>
					</div>
					<p>Polar, Creem, Freemius and Keygen import license keys for free. None of them touch your code, links or emails.</p>
				</Rise>
				<div className="lsm-split">
					<Rise className="lsm-col">
						<h3>
							<Check size={16} className="lsm-yes" /> What a free import moves
						</h3>
						<ul>
							{moves.map(item => (
								<li key={item}>{item}</li>
							))}
						</ul>
					</Rise>
					<Rise className="lsm-col lsm-col--breaks" delay={0.1}>
						<h3>
							<TriangleAlert size={16} className="lsm-warn" /> What still breaks on 1 April
						</h3>
						<ul>
							{breaks.map(item => (
								<li key={item}>{item}</li>
							))}
						</ul>
					</Rise>
				</div>
			</section>

			<section className="section catalog-section" id="packages">
				<Rise className="section-heading">
					<div>
						<p className="eyebrow">PACKAGES</p>
						<h2>One fixed price. You know the cost before we start.</h2>
					</div>
				</Rise>
				<Rise className="lsm-table-wrap">
					<table className="lsm-table">
						<caption className="sr-only">Migration packages compared</caption>
						<thead>
							<tr>
								<td />
								{packages.map(p => (
									<th key={p.name} scope="col" className={p.featured ? 'lsm-featured' : undefined}>
										{p.name}
										<span className="lsm-price">{p.price}</span>
										<span className="lsm-for">{p.for}</span>
									</th>
								))}
							</tr>
						</thead>
						<tbody>
							{rows.map(row => (
								<tr key={row.label}>
									<th scope="row">{row.label}</th>
									{row.cells.map((cell, i) => (
										<td key={packages[i].name} className={packages[i].featured ? 'lsm-featured' : undefined}>
											<TableCell value={cell} />
										</td>
									))}
								</tr>
							))}
						</tbody>
					</table>
				</Rise>
				<p className="lsm-note">
					Bookings after 1 March run as a two-week rush at +50%. If your migration isn’t live by 25 March, you get a full
					refund.
				</p>
			</section>

			<section className="section catalog-section">
				<Rise className="section-heading">
					<div>
						<p className="eyebrow">HOW IT RUNS</p>
						<h2>From first call to switched over.</h2>
					</div>
				</Rise>
				<ol className="lsm-steps">
					{steps.map((step, i) => (
						<motion.li
							key={step.title}
							initial={reduced ? false : { opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.4 }}
							transition={{ duration: 0.55, delay: i * 0.08 }}
						>
							<strong>{step.title}</strong>
							<p>{step.body}</p>
						</motion.li>
					))}
				</ol>
			</section>

			<section className="section catalog-section lsm-tool">
				<Rise>
					<p className="eyebrow">FREE TOOL</p>
					<h2>Doing it yourself? Start with a full export.</h2>
					<p>
						ls-export is free and open source. It saves everything to JSON and CSV, including every license-key
						activation, and counts the PayPal subscriptions you’ll need to handle.
					</p>
					{lsMigration.exportToolUrl ? (
						<a className="text-link" href={lsMigration.exportToolUrl} target="_blank" rel="noopener">
							Get ls-export on GitHub <ArrowUpRight size={16} />
						</a>
					) : null}
				</Rise>
				<Rise delay={0.1}>
					<pre className="lsm-cmd">
						<code>
							<span className="lsm-c"># read-only, runs on your machine</span>
							{'\n'}LEMONSQUEEZY_API_KEY=... npx ls-export --dry-run{'\n\n'}
							<span className="lsm-c"># one store, with product files</span>
							{'\n'}npx ls-export --store 12345 --download-files
						</code>
					</pre>
				</Rise>
			</section>

			<FaqList items={faqs} title="Migration questions" />

			<section className="section catalog-section lsm-closing" id="book">
				<Rise>
					<h2>Get a fixed quote and a finish date in 15 minutes.</h2>
					<p>Show us your store and your app. You’ll know what moves, what breaks, what it costs and when it’s done.</p>
					<BookButton label="Book a migration check" />
					<p className="lsm-alt">
						Prefer email? Write to <a href={`mailto:${studioContact.email}`}>{studioContact.email}</a> with your store URL.
					</p>
					<p className="lsm-fine">
						An independent migration service by Shipping Labs. Not affiliated with or endorsed by Lemon Squeezy, Stripe,
						Polar, Creem, Freemius, Dodo Payments or Paddle.
					</p>
				</Rise>
			</section>
		</div>
	);
}
