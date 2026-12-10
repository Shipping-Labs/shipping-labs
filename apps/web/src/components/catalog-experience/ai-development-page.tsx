import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { Breadcrumb } from '@/components/catalog/breadcrumb';
import { HeroProductScene } from '@/components/catalog-experience/sections/hero-product-scene';
import { ProblemMockup } from '@/components/catalog-experience/sections/problem-mockups';
import { JourneyStory } from '@/components/catalog-experience/sections/journey-story';
import { AiFitCheck } from '@/components/catalog-experience/sections/ai-fit-check';
import { OwnershipHandover } from '@/components/catalog-experience/sections/ownership-handover';
import { HireEditorial } from '@/components/catalog-experience/sections/hire-editorial';
import { ToolsByBenefit, WhereToNext } from '@/components/catalog-experience/sections/tools-and-next';
import { useCatalogChrome } from '@/components/catalog-experience/use-catalog-chrome';
import {
	aiDevelopmentHero,
	aiFaqs,
	aiProblems,
	type ProblemId,
} from '@/data/catalog/flagships/ai-development';
import '@/components/catalog-experience/catalog-xp.css';

export function AiDevelopmentExperience() {
	useCatalogChrome('ai-development');
	const [problem, setProblem] = useState<ProblemId>(aiProblems[0].id);
	const active = aiProblems.find(p => p.id === problem) ?? aiProblems[0];

	return (
		<div className="catalog-xp">
			<section className="cxp-hero cxp-band-dark">
				<div className="cxp-hero-copy">
					<Breadcrumb
						items={[
							{ label: 'Home', to: '/' },
							{ label: 'Services', to: '/services' },
							{ label: 'AI Development' },
						]}
					/>
					<p className="eyebrow">
						<span className="status-dot" />
						{aiDevelopmentHero.eyebrow}
					</p>
					<h1>{aiDevelopmentHero.h1}</h1>
					<p className="cxp-lede cxp-lede--on-dark">{aiDevelopmentHero.lede}</p>
					<p className="cxp-sub cxp-sub--on-dark">{aiDevelopmentHero.sub}</p>
					<div className="button-row">
						<Link className="button primary" to="/contact">
							Book a consultation <ArrowUpRight size={18} />
						</Link>
						<a className="button secondary" href="#problems">
							See common problems
						</a>
					</div>
				</div>
				<HeroProductScene />
			</section>

			<section className="cxp-band-dark cxp-wrap" id="problems">
				<p className="eyebrow">WHAT&apos;S SLOWING YOUR TEAM DOWN?</p>
				<h2 className="cxp-h2">Tap a problem. See what we would build.</h2>
				<div className="cxp-problems">
					<div className="cxp-problems-list" role="tablist" aria-label="Business problems">
						{aiProblems.map(p => (
							<button
								key={p.id}
								type="button"
								role="tab"
								aria-selected={problem === p.id}
								className={problem === p.id ? 'on' : undefined}
								onClick={() => setProblem(p.id)}
							>
								<strong>{p.title}</strong>
								<span>{p.summary}</span>
							</button>
						))}
					</div>
					<div className="cxp-problems-panel" role="tabpanel">
						<ProblemMockup id={active.id} />
						<p className="cxp-problems-caption">{active.summary}</p>
					</div>
				</div>
			</section>

			<JourneyStory />

			<AiFitCheck />

			<OwnershipHandover />

			<HireEditorial />

			<ToolsByBenefit />

			<WhereToNext />

			<section className="cxp-band-light cxp-band-full" data-cxp-light-band id="faq">
				<div className="cxp-wrap cxp-faq">
					<div className="cxp-faq-intro">
						<h2 className="cxp-h2 cxp-h2--dark">Questions we hear</h2>
						<p>
							Still stuck?{' '}
							<Link to="/contact" className="cxp-link-strong">
								Ask us directly
							</Link>{' '}
							— a real person replies.
						</p>
					</div>
					<div className="cxp-faq-list">
						{aiFaqs.map(item => (
							<details key={item.q} className="cxp-faq-item">
								<summary>{item.q}</summary>
								<p>{item.a}</p>
							</details>
						))}
					</div>
				</div>
			</section>

			<section className="cxp-final-cta cxp-band-dark">
				<h2>Ready when your data is — honest when it isn&apos;t.</h2>
				<p>Tell us the outcome. We will scope the smallest step that proves it.</p>
				<Link className="button primary" to="/contact">
					Book a consultation <ArrowUpRight size={18} />
				</Link>
			</section>
		</div>
	);
}