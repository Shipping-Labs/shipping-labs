import { steps as defaultSteps } from '@/data/site';

type Step = { title: string; description: string; detail?: string };

export function ProjectSteps({
	preview = false,
	landing = false,
	steps = defaultSteps,
}: {
	preview?: boolean;
	landing?: boolean;
	steps?: Step[];
}) {
	return (
		<section className="section process-section">
			{!landing ? <span className="edge-label">02 / HOW WE WORK</span> : null}
			<div className={`section-heading${landing ? ' section-heading--stack' : ''}`}>
				<div>
					<p className="eyebrow">HOW WE WORK WITH YOU</p>
					<h2>
						From your idea
						<br />
						to software you can use.
					</h2>
				</div>
				{!landing ? (
					<p>
						We keep you in the loop from the first call
						<br />
						through launch and what comes after.
					</p>
				) : null}
			</div>
			<ol className="steps">
				{steps.map((step, i) => (
					<li key={step.title}>
						<span className="step-number">0{i + 1}</span>
						<h3>{step.title}.</h3>
						<p>{step.description}</p>
						{!preview && step.detail ? <p className="step-detail">{step.detail}</p> : null}
					</li>
				))}
			</ol>
			{!landing ? (
				<div className="process-bottom">
					<span className="tiny-square" />
					<p>Every business is different. We shape the plan around you.</p>
				</div>
			) : null}
		</section>
	);
}