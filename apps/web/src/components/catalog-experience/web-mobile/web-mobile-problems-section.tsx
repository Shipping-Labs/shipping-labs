import { useState } from 'react';
import type { ServiceExperienceConfig } from '@/data/catalog/flagships/service-experience-types';
import { WebMobileProblemStage } from '@/components/catalog-experience/web-mobile/web-mobile-problem-stage';

export function WebMobileProblemsSection({ config }: { config: ServiceExperienceConfig }) {
	const [problemId, setProblemId] = useState(config.problems[0]?.id ?? '');
	const active = config.problems.find(p => p.id === problemId) ?? config.problems[0];

	return (
		<section className="cxp-band-dark cxp-wrap" id="problems">
			<p className="eyebrow">{config.problemsEyebrow}</p>
			<h2 className="cxp-h2">{config.problemsH2}</h2>
			<div className="cxp-problems">
				<div className="cxp-problems-list" role="tablist" aria-label="Business problems">
					{config.problems.map(p => (
						<button
							key={p.id}
							type="button"
							role="tab"
							aria-selected={problemId === p.id}
							className={problemId === p.id ? 'on' : undefined}
							onClick={() => setProblemId(p.id)}
						>
							<strong>{p.title}</strong>
							<span>{p.summary}</span>
						</button>
					))}
				</div>
				<div className="cxp-problems-divider" aria-hidden />
				<div className="cxp-problems-panel" role="tabpanel">
					{active ? (
						<div className="cxp-offering-panel" key={active.id}>
							<WebMobileProblemStage slug={config.slug} problemId={active.id} title={active.title} />
							<p className="cxp-wm-problem-summary">{active.summary}</p>
						</div>
					) : null}
				</div>
			</div>
		</section>
	);
}