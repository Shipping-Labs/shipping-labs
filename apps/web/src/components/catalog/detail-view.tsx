import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { BookCallButton } from '@/components/calendly/book-call-button';
import type { CatalogPage } from '@/data/catalog';
import { Breadcrumb } from '@/components/catalog/breadcrumb';
import { FaqList } from '@/components/catalog/faq-list';
import { RelatedLinks } from '@/components/catalog/related-links';
import { TrustBar } from '@/components/catalog/trust-bar';
import { ContactCallout } from '@/components/contact-callout';
import { CatalogLongForm } from '@/components/catalog/catalog-long-form';

function labelFromPath(path: string): string {
	const slug = path.split('/').filter(Boolean).pop() ?? path;
	return slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
}

export function DetailView({
	page,
	parent,
}: {
	page: CatalogPage;
	parent: { label: string; to: string };
}) {
	const richContent = (page.contentSections?.length ?? 0) > 2;

	const related = (page.internalLinks ?? [])
		.filter(href => href !== page.path)
		.slice(0, 6)
		.map(href => ({ to: href, label: labelFromPath(href) }));

	return (
		<>
			<section className="page-intro catalog-intro">
				<span className="edge-label">SHIPPING LABS / {parent.label.toUpperCase()}</span>
				<Breadcrumb
					items={[
						{ label: 'Home', to: '/' },
						{ label: parent.label, to: parent.to },
						{ label: page.navTitle },
					]}
				/>
				<p className="eyebrow">
					<span className="status-dot" />
					{page.cluster ?? parent.label.toUpperCase()}
				</p>
				<h1>{page.h1}</h1>
				<p className="intro-description">{page.overview ?? page.angle}</p>
				{page.overview && page.angle && page.overview !== page.angle ? (
					<p className="intro-description" style={{ marginTop: 16 }}>{page.angle}</p>
				) : null}
				<div className="button-row">
					<BookCallButton className="button primary">
						Book your slot <ArrowUpRight size={18} />
					</BookCallButton>
					<a className="button secondary" href={richContent ? '#page-body' : '#whats-included'}>
						{richContent ? 'Read more' : 'What’s included'}
					</a>
				</div>
			</section>

			{richContent ? (
				<div id="page-body">
					<CatalogLongForm sections={page.contentSections!} />
				</div>
			) : null}

			{richContent ? null : (
			<>
			<section className="section catalog-section" id="whats-included">
				<div className="section-heading">
					<div>
						<p className="eyebrow">WHAT’S INCLUDED</p>
						<h2>Parts of the work.</h2>
					</div>
					<p>Concrete pieces of scope so the first version is tangible.</p>
				</div>
				<div className="cover-list">
					{(page.coverItems?.length ? page.coverItems : [page.cover || page.angle]).map((item, index) => (
						<article key={item} className="cover-item">
							<span className="row-number">0{index + 1}</span>
							<p>{item}</p>
						</article>
					))}
				</div>
			</section>

			<section className="section catalog-section process-section">
				<div className="studio-grid">
					<div>
						<p className="eyebrow">DEFINITION</p>
						<h2>What this means in practice.</h2>
						<p className="section-copy">{page.definition}</p>
					</div>
					<div className="stats-grid">
						{(page.benefits ?? []).map(benefit => (
							<article key={benefit.title} className="stat-card">
								<strong>{benefit.title}</strong>
								<p>{benefit.body}</p>
							</article>
						))}
					</div>
				</div>
			</section>

			<section className="section catalog-section">
				<div className="section-heading">
					<div>
						<p className="eyebrow">HOW WE DELIVER</p>
						<h2>Consultation → scope → build → handover.</h2>
					</div>
				</div>
				<ol className="steps catalog-steps">
					{(page.process ?? []).map((step, index) => (
						<li key={step.title}>
							<span className="step-number">0{index + 1}</span>
							<h3>{step.title}</h3>
							<p>{step.body}</p>
						</li>
					))}
				</ol>
			</section>

			<section className="section catalog-section">
				<div className="section-heading">
					<div>
						<p className="eyebrow">WHAT YOU GET</p>
						<h2>Deliverables at handover.</h2>
					</div>
					<p>Done means you can run the product without us.</p>
				</div>
				<div className="simple-list">
					{(page.deliverables ?? []).map(item => (
						<div key={item} className="belief-row">
							<span className="tiny-square" />
							<p>{item}</p>
						</div>
					))}
				</div>
			</section>

			<section className="section catalog-section">
				<div className="section-heading">
					<div>
						<p className="eyebrow">USE CASES</p>
						<h2>Situations founders recognise.</h2>
					</div>
				</div>
				<div className="use-case-grid">
					{(page.useCases ?? []).map((item, index) => (
						<article key={item} className="stat-card">
							<span className="micro-label">CASE 0{index + 1}</span>
							<p>{item}</p>
						</article>
					))}
				</div>
			</section>

			<section className="section catalog-section">
				<div className="section-heading">
					<div>
						<p className="eyebrow">STACK AND METHODS</p>
						<h2>Tools we actually use.</h2>
					</div>
					<p>No invented partnership badges — only capabilities we can deliver with.</p>
				</div>
				<div className="tag-list stack-tags">
					{(page.stack ?? []).map(tag => (
						<span key={tag}>{tag.toUpperCase()}</span>
					))}
				</div>
			</section>
			</>
			)}

			<RelatedLinks links={related} />
			{page.faqs?.length ? <FaqList items={page.faqs} /> : null}

			<section className="section catalog-section">
				<TrustBar />
				<div className="price-inquiry catalog-cta">
					<div>
						<p className="micro-label">NEXT STEP</p>
						<h3>Talk through {page.navTitle.toLowerCase()} with a written scope in mind.</h3>
						<p>
							Planning bands live on{' '}
							<Link to="/pricing" className="inline-link">
								/pricing
							</Link>
							. A consultation turns them into a real estimate.
						</p>
					</div>
					<BookCallButton className="button primary">
						Book your slot <ArrowUpRight size={18} />
					</BookCallButton>
				</div>
			</section>

			<ContactCallout />
			<div className="sticky-cta">
				<span>Questions about {page.navTitle.toLowerCase()}?</span>
				<BookCallButton className="button primary">
					Book your slot <ArrowUpRight size={16} />
				</BookCallButton>
			</div>
		</>
	);
}
