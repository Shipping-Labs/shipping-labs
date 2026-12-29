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
				'Shipping Labs is a software studio in Mumbai building software products, AI automations, and web and mobile apps—for businesses that want software that launches and pays off.',
			image: socialImage,
		},
	);
}

const principles = [
	'We start from the business problem—not a technology shopping list.',
	'You work with the people scoping and building the product.',
	'First versions are sized to learn quickly, then expand.',
	'Clear price, clear plan, weekly progress you can see—no surprises.',
];

export default function AboutPage() {
	return (
		<>
			<PageIntro
				label="ABOUT"
				title="A product studio for AI and software that ships."
				description="We help businesses launch products, automate operations, and modernise software that holds them back."
			/>

			<section className="section content-section about-page">
				<div className="about-lede">
					<p className="eyebrow">WHO WE ARE</p>
					<h2>Product engineering from Mumbai, for teams worldwide.</h2>
					<p className="section-copy">
						Shipping Labs helps businesses turn ideas into working software products, AI automations,
						customer-facing apps, and internal tools—and rebuild the legacy systems that slow them down. Our
						team of designers and engineers works with you from first call to launch, and stays on to keep
						improving what we build.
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