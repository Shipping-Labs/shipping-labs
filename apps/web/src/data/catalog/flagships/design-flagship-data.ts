import {
	DESIGN_EXPERIENCE_BY_SLUG,
	type DesignExperienceData,
} from '@/data/catalog/flagships/design-experience-data';

export type DesignOffering = {
	id: string;
	index: string;
	title: string;
	detail: string;
};

export type DesignPageData = {
	heroVisual: 'ui' | 'prototype' | 'journey' | 'brand';
	processSteps: Array<{ index: string; label: string }>;
	offeringsEyebrow: string;
	offeringsH2: string;
	offeringsLede: string;
	offerings: DesignOffering[];
	outcome: { headline: string; lede: string; points: readonly string[] };
};

const OFFERING_ID_BY_TITLE: Record<string, string> = {
	'Research summary': 'research-summary',
	'User flows': 'user-flows',
	'High-fidelity UI': 'high-fidelity-ui',
	'Interactive prototype': 'interactive-prototype',
	'Handoff notes': 'handoff-notes',
	'Clickable prototype': 'clickable-prototype',
	'Scope document': 'scope-document',
	'Test findings': 'test-findings',
	'Demo script': 'demo-script',
	'Visual language': 'visual-language',
	'Journey map': 'journey-map',
	'Service blueprint': 'service-blueprint',
	'Moment playbooks': 'moment-playbooks',
	'Measurement plan': 'measurement-plan',
	'Prioritised backlog': 'prioritised-backlog',
	'Logo suite': 'logo-suite',
	'Colour and type': 'colour-and-type',
	'Usage rules': 'usage-rules',
	'UI integration': 'ui-integration',
	'Template examples': 'template-examples',
};

const HERO_VISUAL_BY_SLUG: Record<string, DesignPageData['heroVisual']> = {
	'ui-ux-design': 'ui',
	'product-design-prototyping': 'prototype',
	'customer-experience-design': 'journey',
	'branding-logo-design': 'brand',
};

const OUTCOME_BY_SLUG: Record<string, DesignPageData['outcome']> = {
	'ui-ux-design': {
		headline: 'Figma your engineers trust on sprint one',
		lede: 'Research, flows, and a component library—spec’d states included—so build matches what product approved.',
		points: [
			'Flows and empty/error states documented',
			'Shared components tied to your stack',
			'Post-build design review pass',
		],
	},
	'product-design-prototyping': {
		headline: 'Align on v1 before engineering bills for guesses',
		lede: 'A clickable story for users, investors, and your build estimate—with stubs marked honestly.',
		points: [
			'Hero journey prototype with realistic copy',
			'Scope doc with in / out for MVP',
			'Test findings folded into the spec',
		],
	},
	'customer-experience-design': {
		headline: 'One journey, owners named, backlog ranked',
		lede: 'Cross-channel maps and moment specs ops can run—not a workshop poster that never ships.',
		points: [
			'Signed journey map with channel layers',
			'Metrics owners and review cadence',
			'90-day prioritised fix list',
		],
	},
	'branding-logo-design': {
		headline: 'Identity that survives app, site, and deck',
		lede: 'Positioning before marks—logo, colour, type, and UI rules your vendors can apply.',
		points: [
			'Vector logo suite + favicon set',
			'Compact guidelines and misuse rules',
			'Product and marketing application examples',
		],
	},
};

function offeringsFromDesign(design: DesignExperienceData): DesignOffering[] {
	return design.deliverables.map((item, i) => {
		const id =
			OFFERING_ID_BY_TITLE[item.title] ??
			item.title
				.toLowerCase()
				.replace(/[^a-z0-9]+/g, '-')
				.replace(/^-|-$/g, '');
		return {
			id,
			index: String(i + 1).padStart(2, '0'),
			title: item.title,
			detail: item.detail,
		};
	});
}

function processFromJourney(design: DesignExperienceData): DesignPageData['processSteps'] {
	return design.journeySteps.map((step, i) => ({
		index: String(i + 1).padStart(2, '0'),
		label: step.title,
	}));
}

export function getDesignPageData(slug: string): DesignPageData | null {
	const design = DESIGN_EXPERIENCE_BY_SLUG[slug];
	if (!design) return null;
	const heroVisual = HERO_VISUAL_BY_SLUG[slug] ?? 'ui';
	const outcome = OUTCOME_BY_SLUG[slug] ?? OUTCOME_BY_SLUG['ui-ux-design']!;
	return {
		heroVisual,
		processSteps: processFromJourney(design),
		offeringsEyebrow: 'WHAT WE DESIGN',
		offeringsH2: design.deliverablesH2,
		offeringsLede:
			'Each deliverable is a file or map your team opens—not a slide deck that stalls in email. Pick one to see what it looks like in practice.',
		offerings: offeringsFromDesign(design),
		outcome,
	};
}