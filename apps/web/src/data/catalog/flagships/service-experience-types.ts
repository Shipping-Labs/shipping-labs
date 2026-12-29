import type { CatalogFaq } from '@/data/catalog';
import type { StudioBentoItem } from '@/data/studio-bento';

export type ServiceProblem = {
	id: string;
	title: string;
	summary: string;
	detail?: string;
};

/** Hero, SEO, problems strip, and FAQs for a catalog service slug (cluster copy modules). */
export type ServiceSlugCopy = {
	meta: { navTitle: string; seoTitle: string; metaDescription: string };
	hero: { eyebrow: string; h1: string; lede: string; sub: string };
	problemsEyebrow: string;
	problemsH2: string;
	problems: ServiceProblem[];
	faqs: CatalogFaq[];
};

export type ServiceJourneyStep = {
	title: string;
	summary: string;
	hoverSummary?: string;
	wide?: boolean;
};

export type ServiceProblemDemo = 'chatbot' | 'mvp' | 'custom-software';
export type ServiceBentoScene = 'ops' | 'product';
export type ServiceExperienceVariant = 'default' | 'design';

export type ServiceExperienceConfig = {
	slug: string;
	variant?: ServiceExperienceVariant;
	problemDemo?: ServiceProblemDemo;
	/** Illustration set for the delivery bento tiles (defaults to AI/ops scenes). */
	bentoScene?: ServiceBentoScene;
	meta: {
		navTitle: string;
		seoTitle: string;
		metaDescription: string;
	};
	hero: {
		eyebrow: string;
		h1: string;
		lede: string;
		sub: string;
	};
	problemsEyebrow: string;
	problemsH2: string;
	problems: ServiceProblem[];
	journey: {
		eyebrow: string;
		h2: string;
		lede: string;
		steps: ServiceJourneyStep[];
	};
	deliveryBento: StudioBentoItem[];
	readiness: { h2: string; body: string };
	faqs: CatalogFaq[];
	whereNext: Array<{ goal: string; links: Array<{ to: string; label: string }> }>;
	finalCta: { h2: string; p: string };
};