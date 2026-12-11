import { AI_CLUSTER_COPY } from '@/data/catalog/flagships/service-copy/ai-cluster';
import { DESIGN_ENG_CLUSTER_COPY } from '@/data/catalog/flagships/service-copy/design-eng-cluster';
import { WEB_CLOUD_QA_CLUSTER_COPY } from '@/data/catalog/flagships/service-copy/web-cloud-qa-cluster';
import type { ServiceSlugCopy } from '@/data/catalog/flagships/service-experience-types';

export const SERVICE_SLUG_COPY: Record<string, ServiceSlugCopy> = {
	...AI_CLUSTER_COPY,
	...DESIGN_ENG_CLUSTER_COPY,
	...WEB_CLOUD_QA_CLUSTER_COPY,
};

export function serviceSlugCopy(slug: string): ServiceSlugCopy | undefined {
	return SERVICE_SLUG_COPY[slug];
}