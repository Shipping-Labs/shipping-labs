import type { ReactNode } from 'react';

export function ProblemPanelLayout({
	summary,
	children,
}: {
	summary: ReactNode;
	children: ReactNode;
}) {
	return (
		<div className="cxp-problem-panel-inner">
			<p className="cxp-problem-summary">{summary}</p>
			<div className="cxp-demo-stage">{children}</div>
		</div>
	);
}