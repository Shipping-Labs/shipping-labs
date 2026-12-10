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
	'Included features and acceptance criteria',
	'Explicit out-of-scope list for the first version',
	'Milestones, owners and review cadence',
	'Repository, environments and handover checklist',
	'Running costs (including AI cost per request when relevant)',
];

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'How a Project Works | Shipping Labs',
			description:
				'Consultation, written scope, build and handover. Talk with the people doing the work, own the repository, and run your product when we finish.',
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
				description="A clear path from the first message to a product you own. The person you talk to at the start stays close to the code."
			/>
			<ProjectSteps
				steps={[
					{
						title: 'Consultation',
						description: 'Talk through goals, users and what the first version must do.',
						detail: 'You speak with people close to the work — not a handoff chain.',
					},
					{
						title: 'Written scope',
						description: 'What is in, what is out, milestones and a planning band on paper.',
						detail: 'A written scope comes before the build and before a fixed quote.',
					},
					{
						title: 'Build',
						description: 'Design and engineering in your repository, with reviews and tests.',
						detail: 'Quality gates and staging environments are part of delivery — not launch surprises.',
					},
					{
						title: 'Handover',
						description: 'You can run the product without us.',
						detail: 'Repo, docs, environments and optional maintenance are scoped separately.',
					},
				]}
			/>
			<section className="section catalog-section">
				<div className="studio-grid">
					<div>
						<p className="eyebrow">WRITTEN SCOPE</p>
						<h2>What the scope document contains.</h2>
						<p className="section-copy">
							Before development starts, you get a written scope — not a slide deck. It is the document that turns a planning band into an
							estimate, and an estimate into work everyone can point at.
						</p>
						<Link className="text-link" to="/pricing">
							See planning bands <ArrowUpRight size={18} />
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
						<p>Tell us what you want built, who it is for, and your planning band if you have one.</p>
					</li>
					<li>
						<span className="step-number">02</span>
						<h3>Reply within one business day.</h3>
						<p>We read the inquiry and schedule a consultation — not a checkout.</p>
					</li>
					<li>
						<span className="step-number">03</span>
						<h3>Written estimate within 48 hours.</h3>
						<p>Once we have enough detail, you get a written estimate. A full written scope comes before the build.</p>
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