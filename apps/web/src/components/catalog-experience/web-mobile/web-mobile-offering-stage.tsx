type Props = { slug: string; offeringId: string };

const CAPTIONS: Record<string, Record<string, string>> = {
	'mobile-app-development': {
		consumer: 'Account & self-service',
		field: 'Offline capture queue',
		b2b: 'Partner roles',
		'legacy-mobile': 'Store & signing audit',
		companion: 'Mobile workflow slice',
	},
	'website-development': {
		corporate: 'Service hierarchy',
		replatform: 'Redirect map',
		cms: 'Editor preview',
		perf: 'Core Web Vitals',
		local: 'Location templates',
	},
	'web-application-development': {
		portal: 'Customer portal',
		internal: 'Ops dashboard',
		saas: 'Billing & onboarding',
		integrate: 'Integration queue',
		extend: 'Module extension',
	},
	'custom-web-development': {
		'portal-custom': 'Partner portal',
		configurator: 'Quote rules',
		'ops-replace': 'Validated forms',
		unify: 'Single ops surface',
		phased: 'Phase milestone',
	},
	'landing-pages': {
		campaign: 'Ad message match',
		launch: 'Launch narrative',
		template: 'Reusable blocks',
		cro: 'Variant B',
		speed: 'Mobile LCP pass',
	},
};

export function WebMobileOfferingStage({ slug, offeringId }: Props) {
	const caption = CAPTIONS[slug]?.[offeringId] ?? 'Preview';
	const shell =
		slug === 'mobile-app-development'
			? 'phone'
			: slug === 'landing-pages'
				? 'landing'
				: slug === 'web-application-development' || slug === 'custom-web-development'
					? 'app'
					: 'browser';

	return (
		<div className={`cxp-wm-stage cxp-wm-stage--${shell}`}>
			<div className="cxp-wm-stage-chrome" aria-hidden>
				{shell === 'phone' ? (
					<>
						<span className="cxp-wm-stage-notch" />
						<span className="cxp-wm-stage-time">9:41</span>
					</>
				) : shell === 'browser' ? (
					<>
						<span className="cxp-wm-stage-dot" />
						<span className="cxp-wm-stage-dot" />
						<span className="cxp-wm-stage-dot" />
						<span className="cxp-wm-stage-url">yoursite.com</span>
					</>
				) : shell === 'landing' ? (
					<span className="cxp-wm-stage-pill">Campaign URL</span>
				) : (
					<span className="cxp-wm-stage-pill">Signed in · Ops</span>
				)}
			</div>
			<div className="cxp-wm-stage-body">
				<p className="cxp-wm-stage-kicker">{caption}</p>
				<div className="cxp-wm-stage-blocks">
					<span className="cxp-wm-stage-block cxp-wm-stage-block--wide" />
					<span className="cxp-wm-stage-block" />
					<span className="cxp-wm-stage-block" />
					<span className="cxp-wm-stage-block cxp-wm-stage-block--accent" />
				</div>
				<div className="cxp-wm-stage-cta">Primary action</div>
			</div>
		</div>
	);
}