import type { CatalogPage } from '@/data/catalog';
import { clusterKeyFromLabel, clusterTemplate } from '@/data/catalog/flagships/cluster-templates';
import {
	CHATBOT_DELIVERY_BENTO,
	CHATBOT_JOURNEY_STEPS,
	MVP_DELIVERY_BENTO,
	MVP_JOURNEY_STEPS,
} from '@/data/catalog/flagships/chatbot-mvp-flagship';
import {
	LEGACY_DELIVERY_BENTO,
	LEGACY_FAQS,
	LEGACY_JOURNEY_STEPS,
} from '@/data/catalog/flagships/legacy-modernization-data';
import {
	DESIGN_EXPERIENCE_BY_SLUG,
	DESIGN_SERVICE_SLUGS,
} from '@/data/catalog/flagships/design-experience-data';
import { serviceSlugCopy } from '@/data/catalog/flagships/service-copy';
import {
	getDigitalGrowthPageData,
	DIGITAL_GROWTH_FLAGSHIP_SLUGS,
} from '@/data/catalog/flagships/digital-growth-flagship-data';
import {
	getWebMobilePageData,
	WEB_MOBILE_FLAGSHIP_SLUGS,
} from '@/data/catalog/flagships/web-mobile-flagship-data';
import type { ServiceExperienceConfig } from '@/data/catalog/flagships/service-experience-types';

function labelFromPath(path: string): string {
	const slug = path.split('/').filter(Boolean).pop() ?? path;
	return slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
}

function whereNextForPage(page: CatalogPage) {
	const related = (page.internalLinks ?? [])
		.filter(href => href.startsWith('/services/') && href !== page.path)
		.slice(0, 3)
		.map(to => ({ to, label: labelFromPath(to) }));

	return [
		...(related.length
			? [{ goal: 'Related services', links: related }]
			: []),
		{
			goal: 'Next step',
			links: [
				{ to: '/contact', label: 'Contact' },
				{ to: '/services', label: 'All services' },
			],
		},
	];
}

export function getServiceExperience(page: CatalogPage): ServiceExperienceConfig | null {
	const copy = serviceSlugCopy(page.slug);
	if (!copy) return null;

	const clusterKey = clusterKeyFromLabel(page.cluster);
	const template = clusterTemplate(clusterKey);

	const isDesign = DESIGN_SERVICE_SLUGS.has(page.slug);
	const isChatbot = page.slug === 'ai-chatbot-development';
	const isMvp = page.slug === 'mvp-development';
	const isLegacy = page.slug === 'legacy-modernization';
	const isWebMobile = WEB_MOBILE_FLAGSHIP_SLUGS.has(page.slug);
	const isDigitalGrowth = DIGITAL_GROWTH_FLAGSHIP_SLUGS.has(page.slug);
	const webMobile = isWebMobile ? getWebMobilePageData(page.slug) : undefined;
	const digitalGrowth = isDigitalGrowth ? getDigitalGrowthPageData(page.slug) : undefined;

	const journey =
		isDigitalGrowth && digitalGrowth
			? {
					eyebrow: digitalGrowth.journeyEyebrow,
					h2: digitalGrowth.journeyH2,
					lede: digitalGrowth.journeyLede,
					steps: digitalGrowth.journeySteps,
				}
			: isWebMobile && webMobile
			? {
					eyebrow: webMobile.journeyEyebrow,
					h2: webMobile.journeyH2,
					lede: webMobile.journeyLede,
					steps: webMobile.journeySteps,
				}
			: isLegacy
			? {
					eyebrow: 'MODERNIZATION PROCESS',
					h2: 'From legacy reality to software your team can run',
					lede: 'Six phases, each with a clear outcome—assessment, roadmap, step-by-step rebuild, data checks, and switch-over without downtime surprises.',
					steps: LEGACY_JOURNEY_STEPS,
				}
			: isChatbot
			? {
					eyebrow: 'FROM BOT DESIGN TO LIVE',
					h2: 'How we ship chatbots',
					lede: 'Channel, content, human handoff, pilot, launch—each step proven before the next one starts.',
					steps: CHATBOT_JOURNEY_STEPS,
				}
			: isMvp
				? {
						eyebrow: 'FROM IDEA TO LAUNCH',
						h2: 'How we ship an MVP',
						lede: 'A focused v1, a real production launch, analytics from day one, and a demo that survives investor scrutiny.',
						steps: MVP_JOURNEY_STEPS,
					}
				: template.journey;

	return {
		slug: page.slug,
		variant: isDesign ? 'design' : 'default',
		problemDemo: isChatbot
			? 'chatbot'
			: isMvp
				? 'mvp'
				: page.slug === 'custom-software-development'
					? 'custom-software'
					: undefined,
		bentoScene: isMvp || clusterKey === 'engineering' ? 'product' : 'ops',
		meta: copy.meta,
		hero: copy.hero,
		problemsEyebrow: copy.problemsEyebrow,
		problemsH2: copy.problemsH2,
		problems: copy.problems,
		journey,
		deliveryBento:
			isDigitalGrowth && digitalGrowth
				? digitalGrowth.deliveryBento
				: isWebMobile && webMobile
				? webMobile.deliveryBento
				: isLegacy
					? LEGACY_DELIVERY_BENTO
					: isChatbot
						? CHATBOT_DELIVERY_BENTO
						: isMvp
							? MVP_DELIVERY_BENTO
							: template.deliveryBento,
		readiness: template.readiness,
		faqs: isLegacy ? LEGACY_FAQS : copy.faqs,
		whereNext: whereNextForPage(page),
		finalCta: template.finalCta,
	};
}

export function hasCatalogServiceExperience(slug: string): boolean {
	return Boolean(serviceSlugCopy(slug));
}

export function getDesignExperienceData(slug: string) {
	return DESIGN_EXPERIENCE_BY_SLUG[slug];
}