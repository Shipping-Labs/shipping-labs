import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import type { Route } from './+types/how-it-works';
import { seo } from '@/lib/seo';
import { socialImage } from '@/data/site';
import { PageIntro } from '@/components/page-intro';
import { ProjectSteps } from '@/components/process/project-steps';
import { TrustBar } from '@/components/catalog/trust-bar';
import { ContactCallout } from '@/components/contact-callout';

const scopeItems = [
	'What the first version will do for your business—and how we will measure it',
	'What waits for later, so v1 launches on time',
	'Price and timeline, with weekly demo dates',
	'Which of your tools and systems it connects to',
	'Running costs (hosting, and AI cost per request when relevant)',
];

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'How a Project Works | Shipping Labs',
			description:
				'Free consultation, a clear plan and price, a build with weekly demos, then launch and growth. Work directly with the people building your product.',
			image: socialImage,
		},
	);
}

export default function ProcessPage() {
	return (
		<>
			<PageIntro
				label="HOW A PROJECT WORKS"
				title="How a Shipping Labs project works."
				description="A clear path from the first message to software your customers and team use every day. The team you meet at the start stays with you through launch."
			/>
			<ProjectSteps
				steps={[
					{
						title: 'Consultation',
						description: 'Talk through goals, users and what the first version must do.',
						detail: 'Free, no obligation. You speak with the people who will build it.',
					},
					{
						title: 'Plan & price',
						description: 'What v1 will do, what waits, the timeline and the price.',
						detail: 'You know exactly what you are paying for before we start.',
					},
					{
						title: 'Build',
						description: 'Design and engineering with a demo you can click every week.',
						detail: 'Tested on the paths your customers and team use most — no launch-day surprises.',
					},
					{
						title: 'Launch & grow',
						description: 'We take it live and train your team.',
						detail: 'Then we keep improving it from real usage — support plans available.',
					},
				]}
			/>
			<section className="section catalog-section">
				<div className="studio-grid">
					<div>
						<p className="eyebrow">BEFORE WE START</p>
						<h2>What your plan covers.</h2>
						<p className="section-copy">
							Before development starts, you get a short, plain-English plan — not a slide deck. It says what you get, when, and what it
							costs, so everyone is pointing at the same goal.
						</p>
						<Link className="text-link" to="/pricing">
							See pricing <ArrowUpRight size={18} />
						</Link>
					</div>
					<div className="simple-list">
						{scopeItems.map(item => (
							<div key={item} className="belief-row">
								<span className="tiny-square" />
								<p>{item}</p>
							</div>
						))}
					</div>
				</div>
			</section>
			<section className="section catalog-section">
				<div className="section-heading">
					<div>
						<p className="eyebrow">HOW TO START</p>
						<h2>Three steps to begin.</h2>
					</div>
				</div>
				<ol className="steps catalog-steps">
					<li>
						<span className="step-number">01</span>
						<h3>Send a few lines.</h3>
						<p>Tell us what you want built, who it is for, and your budget if you have one in mind.</p>
					</li>
					<li>
						<span className="step-number">02</span>
						<h3>We reply within one business day.</h3>
						<p>Our team reads it and sets up a free call — no sales script.</p>
					</li>
					<li>
						<span className="step-number">03</span>
						<h3>Proposal within 48 hours.</h3>
						<p>After the call, you get a clear proposal with price and timeline. Then we start building.</p>
					</li>
				</ol>
			</section>
			<section className="section catalog-section">
				<TrustBar />
			</section>
			<ContactCallout />
		</>
	);
}