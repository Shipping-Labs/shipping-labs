type Props = { slug: string; problemId: string; title: string };

/** Visual echo for the active problem tab — same shell family as offerings. */
export function WebMobileProblemStage({ slug, problemId, title }: Props) {
	const shell =
		slug === 'mobile-app-development'
			? 'phone'
			: slug === 'landing-pages'
				? 'landing'
				: slug === 'web-application-development' || slug === 'custom-web-development'
					? 'app'
					: 'browser';

	return (
		<div className={`cxp-wm-problem cxp-wm-stage cxp-wm-stage--${shell}`}>
			<div className="cxp-wm-problem-tag">{problemId.replace(/^[a-z]+-/, '').replace(/-/g, ' ')}</div>
			<div className="cxp-wm-stage-body">
				<p className="cxp-wm-stage-kicker">{title}</p>
				<ul className="cxp-wm-problem-list">
					<li>Current pain visible in workflow</li>
					<li>Fix scoped to measurable outcome</li>
					<li>Validation before full build</li>
				</ul>
			</div>
		</div>
	);
}