import { aiJourneySteps } from '@/data/catalog/flagships/ai-development';

const previews = [
	{
		title: 'Written brief',
		lines: ['Who uses it', 'What “good” looks like', 'What we are not doing yet'],
	},
	{
		title: 'Data checklist',
		lines: ['Sample export attached', 'Security contact named', 'Gaps listed plainly'],
	},
	{
		title: 'Clickable prototype',
		lines: ['Try the flow on sample data', 'Share link for leaders', 'Feedback captured'],
	},
	{
		title: 'Live feature',
		lines: ['Live in your app', 'Approvals in place', 'Rollback ready'],
	},
	{
		title: 'Health review',
		lines: ['Quality check', 'Spend check', 'Next improvements agreed'],
	},
];

export function JourneyVisual({ activeIndex }: { activeIndex: number }) {
	const step = aiJourneySteps[activeIndex] ?? aiJourneySteps[0];
	const preview = previews[activeIndex] ?? previews[0];

	return (
		<div className="cxp-journey-preview" aria-hidden>
			<p className="cxp-journey-preview-label">Example · What you receive</p>
			<div className="cxp-journey-preview-card">
				<span className="cxp-step-num">{String(activeIndex + 1).padStart(2, '0')}</span>
				<h3>{preview.title}</h3>
				<ul>
					{preview.lines.map(line => (
						<li key={line}>{line}</li>
					))}
				</ul>
				<p className="cxp-journey-preview-note">{step.customerGets}</p>
			</div>
		</div>
	);
}