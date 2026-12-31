import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { BookCallButton } from '@/components/calendly/book-call-button';
import { BookCallInlineLink } from '@/components/calendly/book-call-inline-link';
import type { CatalogContentSection } from '@/data/catalog';

const fade = {
	initial: { opacity: 0, y: 14 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true, margin: '-40px' },
	transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
};

export function CatalogLongForm({ sections }: { sections: CatalogContentSection[] }) {
	return (
		<div className="catalog-long-form">
			{sections.map((section, index) => {
				if (section.kind === 'cta') {
					return (
						<motion.section
							key={section.id}
							className="section catalog-section catalog-long-cta"
							{...fade}
							transition={{ ...fade.transition, delay: index * 0.03 }}
						>
							<div className="contact-callout" style={{ margin: 0 }}>
								<div>
									<p className="eyebrow">NEXT STEP</p>
									<h2>{section.heading}</h2>
									{section.paragraphs[0] ? (
										<p className="intro-description">{section.paragraphs[0]}</p>
									) : null}
								</div>
								<BookCallButton className="button primary">
									Book a free call <ArrowUpRight size={18} />
								</BookCallButton>
							</div>
						</motion.section>
					);
				}

				const variant =
					section.kind === 'capabilities' || section.subsections.length > 2
						? 'grid'
						: section.kind === 'stack'
							? 'tags'
							: index % 2 === 1
								? 'split'
								: 'default';

				return (
					<motion.section
						key={section.id}
						id={section.id}
						className={`section catalog-section catalog-long-section catalog-long-${variant}`}
						{...fade}
						transition={{ ...fade.transition, delay: Math.min(index * 0.04, 0.24) }}
					>
						<div className="section-heading">
							<div>
								<p className="eyebrow">
									{section.kind === 'process'
										? 'HOW IT RUNS'
										: section.kind === 'depth'
											? 'IN DEPTH'
											: section.kind === 'capabilities'
												? 'CAPABILITIES'
												: 'OVERVIEW'}
								</p>
								<h2>{section.heading}</h2>
							</div>
							{section.paragraphs[0] && variant === 'default' ? (
								<p>{section.paragraphs[0]}</p>
							) : null}
						</div>

						{variant === 'default' && section.paragraphs.length > 1 ? (
							<div className="catalog-long-prose">
								{section.paragraphs.slice(section.paragraphs[0] ? 1 : 0).map(p => (
									<p key={p.slice(0, 48)}>{p}</p>
								))}
							</div>
						) : null}

						{variant === 'split' ? (
							<div className="studio-grid">
								<div className="catalog-long-prose">
									{section.paragraphs.map(p => (
										<p key={p.slice(0, 48)}>{p}</p>
									))}
								</div>
								{section.items.length ? (
									<div className="simple-list">
										{section.items.map(item => (
											<div key={item} className="belief-row">
												<span className="tiny-square" />
												<p>{item}</p>
											</div>
										))}
									</div>
								) : null}
							</div>
						) : null}

						{variant === 'tags' && section.items.length ? (
							<div className="tag-list stack-tags">
								{section.items.map(tag => (
									<span key={tag}>{tag}</span>
								))}
							</div>
						) : null}

						{section.subsections.length > 0 ? (
							<div className="catalog-subsection-grid">
								{section.subsections.map(sub => (
									<article key={sub.heading} className="stat-card catalog-sub-card">
										<p className="micro-label">{sub.heading.toUpperCase()}</p>
										{sub.paragraphs.map(p => (
											<p key={p.slice(0, 40)}>{p}</p>
										))}
										{sub.items.length ? (
											<ul className="catalog-sub-list">
												{sub.items.map(item => (
													<li key={item}>{item}</li>
												))}
											</ul>
										) : null}
									</article>
								))}
							</div>
						) : null}

						{variant === 'grid' && !section.subsections.length && section.items.length ? (
							<div className="use-case-grid">
								{section.items.map(item => (
									<article key={item} className="stat-card">
										<p>{item}</p>
									</article>
								))}
							</div>
						) : null}

						{section.kind === 'related' ? (
							<p className="pricing-note">
								See related pages in the footer catalog or{' '}
								<BookCallInlineLink className="inline-link">book your slot</BookCallInlineLink>
								.
							</p>
						) : null}
					</motion.section>
				);
			})}
		</div>
	);
}