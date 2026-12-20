type PageIntroProps = {
	label: string;
	title: string;
	description: string;
};

export function PageIntro({ label, title, description }: PageIntroProps) {
	return (
		<section className="page-intro page-intro--plain">
			<p className="eyebrow">
				<span className="status-dot" />
				{label}
			</p>
			<h1>{title}</h1>
			<p className="intro-description">{description}</p>
		</section>
	);
}