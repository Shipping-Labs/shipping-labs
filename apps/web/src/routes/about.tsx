import { Link } from 'react-router';
import type { Route } from './+types/about';
import { seo } from '@/lib/seo';
import { socialImage } from '@/data/site';
import { PageIntro } from '@/components/page-intro';
import { FaqList } from '@/components/catalog/faq-list';
import { TrustBar } from '@/components/catalog/trust-bar';
import { ContactCallout } from '@/components/contact-callout';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'About Shipping Labs | Product Engineering Studio',
			description:
				'Shipping Labs is a founder-led software and product engineering company. We take startups and businesses from idea to a launched product, with a written scope and code you own.',
			image: socialImage,
		},
	);
}

const principles = [
	'Scope first — a written plan before the build.',
	'No black box — you can see the work and own the repository.',
	'Production-ready over throwaway — a first release you can run.',
	'You talk to the people doing the work.',
];

const faqs = [
	{
		q: 'Where is the team located, and how do time zones work?',
		a: 'The studio is based in India — [PLACEHOLDER: public office address — proposed: Mira Bhayandar, Mumbai, India; confirm before publishing]. We work with teams worldwide and agree overlap windows in writing.',
	},
	{
		q: 'Who writes the code?',
		a: 'The people close to the scoping conversation. We do not hand you off to an anonymous bench after the sale.',
	},
	{
		q: 'Who owns the IP?',
		a: 'For paid work, you own the code and IP unless a contract says otherwise.',
	},
	{
		q: 'Do you work with existing teams?',
		a: 'Yes. Many projects sit beside an in-house product or engineering team.',
	},
];

export default function AboutPage() {
	return (
		<>
			<PageIntro
				label="ABOUT"
				title="A founder-led studio for products that have to ship."
				description="Who we are, how we work, and why a client should trust a small, senior team with a first version or a larger build."
			/>

			<section className="section content-section">
				<div className="studio-grid">
					<div>
						<p className="eyebrow">THE STORY</p>
						<h2>Founder-led product engineering, based in India, working worldwide.</h2>
						<p className="section-copy">
							Shipping Labs helps startups and businesses go from an idea to a launched, scalable product — with one accountable team covering strategy, design, engineering, quality, launch and growth.
						</p>
						<p className="section-copy">
							Studio base: [PLACEHOLDER: public office address — proposed: Mira Bhayandar, Mumbai, India; confirm before publishing]. Years in operation: [PLACEHOLDER: years in operation — proposed: 8; confirm before publishing]. Founder name: [PLACEHOLDER: founder name for the About page, if it should be public].
						</p>
					</div>
					<div className="stats-grid">
						<article className="stat-card">
							<strong>Scope first</strong>
							<p>A written scope defines what the first version includes and what it leaves out.</p>
						</article>
						<article className="stat-card">
							<strong>Your repo</strong>
							<p>The work lands in a repository you own. At handover, you can run the product without us.</p>
						</article>
						<article className="stat-card">
							<strong>Senior conversation</strong>
							<p>You talk with the people doing the work — not a sales layer that disappears.</p>
						</article>
						<article className="stat-card">
							<strong>Global clients</strong>
							<p>Particular focus on startups and high-growth teams in the US, UK and EU, plus India and other markets.</p>
						</article>
					</div>
				</div>

				<div className="belief-list">
					{principles.map((item, index) => (
						<div key={item} className="belief-row">
							<span className="row-number">0{index + 1}</span>
							<p>{item}</p>
						</div>
					))}
				</div>
			</section>

			<section className="section catalog-section">
				<div className="section-heading">
					<div>
						<p className="eyebrow">WHO WE WORK WITH</p>
						<h2>Startup founders and operators inside growing companies.</h2>
					</div>
					<p>Sectors we know include fintech, health, AI and the wider industry list on /industries.</p>
				</div>
				<div className="related-grid">
					<Link className="related-card" to="/case-studies">
						<span className="micro-label">WORK</span>
						<strong>Representative case studies</strong>
					</Link>
					<Link className="related-card" to="/pricing">
						<span className="micro-label">PLANNING</span>
						<strong>USD planning bands</strong>
					</Link>
					<Link className="related-card" to="/hire-developers">
						<span className="micro-label">HIRE</span>
						<strong>Dedicated developers and pods</strong>
					</Link>
					<Link className="related-card" to="/how-it-works">
						<span className="micro-label">PROCESS</span>
						<strong>Consultation → scope → build → handover</strong>
					</Link>
				</div>
				<TrustBar />
			</section>

			<FaqList items={faqs} />
			<ContactCallout />
		</>
	);
}
