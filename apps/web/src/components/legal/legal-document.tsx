import type { ReactNode } from 'react';

export type LegalSection = {
	id?: string;
	title: string;
	paragraphs: string[];
	list?: string[];
};

type Props = {
	effectiveLabel: string;
	sections: LegalSection[];
	aside: ReactNode;
};

export function LegalDocument({ effectiveLabel, sections, aside }: Props) {
	return (
		<section className="section legal-doc">
			<p className="legal-effective eyebrow">{effectiveLabel}</p>
			<div className="legal-doc-layout">
				<div className="legal-prose">
					{sections.map(section => (
						<article
							key={section.title}
							id={section.id}
							className="legal-section"
						>
							<h2>{section.title}</h2>
							{section.paragraphs.map((paragraph, index) => (
								<p key={index}>{paragraph}</p>
							))}
							{section.list?.length ? (
								<ul className="legal-list">
									{section.list.map(item => (
										<li key={item}>{item}</li>
									))}
								</ul>
							) : null}
						</article>
					))}
				</div>
				<aside className="legal-aside stat-card">{aside}</aside>
			</div>
		</section>
	);
}