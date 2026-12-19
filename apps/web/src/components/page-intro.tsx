type PageIntroProps = {
	label: string;
	title: string;
	description: string;
	/** Vertical “SHIPPING LABS / …” rail — off for plain legal pages. */
	showEdgeLabel?: boolean;
};

export function PageIntro({
	label,
	title,
	description,
	showEdgeLabel = true,
}: PageIntroProps) {
	return (
		<section className={`page-intro${showEdgeLabel ? '' : ' page-intro--plain'}`}>
			{showEdgeLabel ? <span className="edge-label">SHIPPING LABS / {label}</span> : null}
			<p className="eyebrow">
				<span className="status-dot" />
				{label}
			</p>
			<h1>{title}</h1>
			<p className="intro-description">{description}</p>
		</section>
	);
}
