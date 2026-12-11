export function GenericProblemPanel({
	title,
	summary,
	detail,
}: {
	title: string;
	summary: string;
	detail?: string;
}) {
	return (
		<div className="cxp-problems-panel-inner cxp-problems-panel-inner--generic">
			<p className="cxp-problems-panel-kicker">What we&apos;d build</p>
			<h3 className="cxp-problems-panel-title">{title}</h3>
			<p className="cxp-problems-panel-summary">{summary}</p>
			{detail ? <p className="cxp-problems-panel-detail">{detail}</p> : null}
		</div>
	);
}