import { useReducedMotion } from 'framer-motion';

const visuals = [
	{ title: 'Brief', lines: ['Outcome:', 'Users:', 'Not included:'] },
	{ title: 'Checklist', lines: ['☑ Sample export', '☐ Security review', '☐ Owner named'] },
	{ title: 'Prototype', lines: ['[ Try flow ]', '[ Approve ]', '[ Export ]'] },
	{ title: 'Live', lines: ['Status: Active', 'Rollback: Ready'] },
	{ title: 'Review', lines: ['Quality · Cost', 'Next actions'] },
];

export function JourneyVisual() {
	const reduced = useReducedMotion();

	return (
		<div className="cxp-evolve" aria-hidden={reduced ? undefined : true}>
			<p className="cxp-evolve-label">Example deliverable</p>
			{visuals.map((v, i) => (
				<div key={v.title} className="cxp-evolve-layer" data-layer={i}>
					<strong>{v.title}</strong>
					{v.lines.map(line => (
						<p key={line}>{line}</p>
					))}
				</div>
			))}
		</div>
	);
}