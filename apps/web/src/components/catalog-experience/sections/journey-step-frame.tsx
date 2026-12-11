import type { ReactNode } from 'react';

export function JourneyStepFrame({
	stepIndex,
	title,
	children,
}: {
	stepIndex: number;
	title: string;
	children: ReactNode;
}) {
	return (
		<div className="cxp-journey-frame">
			<div className="cxp-journey-frame-chrome">
				<span className="cxp-journey-frame-dots" aria-hidden>
					<i />
					<i />
					<i />
				</span>
				<span className="cxp-journey-frame-title">
					Step {String(stepIndex + 1).padStart(2, '0')} · {title}
				</span>
			</div>
			<div className="cxp-journey-frame-body">{children}</div>
		</div>
	);
}