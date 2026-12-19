import { Link } from 'react-router';
import type { Route } from './+types/about';
import { seo } from '@/lib/seo';
import { socialImage, studioContact } from '@/data/site';
import { PageIntro } from '@/components/page-intro';
import { ContactCallout } from '@/components/contact-callout';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'About Shipping Labs | AI & Software Studio',
			description:
				'Shipping Labs is a hands-on studio in Mumbai building AI features, web and mobile products on your data—with clear scope and code you own.',
			image: socialImage,
		},
	);
}

const principles = [
	'Scope in writing before the build.',
	'You own the repository and the deliverables we agree in contract.',
	'You work with the people scoping and shipping the work.',
	'Milestones you can track—not a black-box agency handoff.',
];

export default function AboutPage() {
	return (
		<>
			<PageIntro
				label="ABOUT"
				title="A small studio for AI and software that ships."
				description="We design and build on your data—with agreed milestones and full source ownership."
			/>

			<section className="section content-section about-page">
				<div className="about-lede">
					<p className="eyebrow">WHO WE ARE</p>
					<h2>Product engineering from Mumbai, for teams worldwide.</h2>
					<p className="section-copy">
						Shipping Labs helps businesses turn ideas into working AI features, customer-facing apps, and
						internal tools. One senior team from discovery through launch.
					</p>
					<p className="section-copy about-studio-line">
						Studio: {studioContact.addressDisplay}. Reply by email or book a call when you are ready to talk
						through a real project.
					</p>
				</div>

				<div className="belief-list">
					{principles.map((item, index) => (
						<div key={item} className="belief-row">
							<span className="row-number">0{index + 1}</span>
							<p>{item}</p>
						</div>
					))}
				</div>

				<div className="about-next-links">
					<Link className="related-card" to="/services">
						<span className="micro-label">SERVICES</span>
						<strong>What we build</strong>
					</Link>
					<Link className="related-card" to="/how-it-works">
						<span className="micro-label">PROCESS</span>
						<strong>How a project runs</strong>
					</Link>
					<Link className="related-card" to="/contact">
						<span className="micro-label">CONTACT</span>
						<strong>Book a call or send a proposal</strong>
					</Link>
				</div>
			</section>

			<ContactCallout />
		</>
	);
}