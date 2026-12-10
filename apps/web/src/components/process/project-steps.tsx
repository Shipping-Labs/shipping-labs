import { steps as defaultSteps } from '@/data/site';

type Step = { title: string; description: string; detail?: string };

export function ProjectSteps({
	preview = false,
	steps = defaultSteps,
}: {
	preview?: boolean;
	steps?: Step[];
}) {
	return (
		<section className="section process-section">
			<span className="edge-label">02 / HOW WE WORK</span>
			<div className="section-heading">
				<div>
					<p className="eyebrow">HOW A PROJECT WORKS</p>
					<h2>
						From an idea
						<br />
						to a working product.
					</h2>
				</div>
				<p>
					A practical path from the first
					<br />
					conversation to what comes next.
				</p>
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
			<div className="process-bottom">
				<span className="tiny-square" />
				<p>Every project is different. The approach is shaped around your needs.</p>
			</div>
		</section>
	);
}
