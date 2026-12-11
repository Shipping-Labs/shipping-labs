import type { Route } from './+types/home';
import { seo } from '@/lib/seo';
import { socialImage } from '@/data/site';
import { Hero } from '@/components/home/hero';
import { ServiceList } from '@/components/services/service-list';
import { StudioBentoSection } from '@/components/home/studio-bento-section';
import { ProjectSteps } from '@/components/process/project-steps';
import { PlanningBands } from '@/components/pricing/planning-bands';
import { ContactCallout } from '@/components/contact-callout';
import { Reveal } from '@/components/home/reveal';
import { MotionConfig } from 'framer-motion';

export default function HomePage() {
	return (
		<MotionConfig reducedMotion="user">
			<Hero />
			<Reveal>
				<ServiceList preview />
			</Reveal>
			<Reveal>
				<StudioBentoSection />
			</Reveal>
			<Reveal>
				<ProjectSteps preview />
			</Reveal>
			<Reveal>
				<PlanningBands preview />
			</Reveal>
			<Reveal>
				<ContactCallout />
			</Reveal>
		</MotionConfig>
	);
}

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'Shipping Labs — Software, web, and AI for your business',
			description:
				'AI features and custom software on your data, with clear milestones and code you own. Web and mobile too. Start with a free conversation.',
			image: socialImage,
			jsonLd: [
				{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'Shipping Labs' },
				{
					'@context': 'https://schema.org',
					'@type': 'Organization',
					name: 'Shipping Labs',
					description: 'Custom software, web and mobile apps, and AI help for businesses.',
					sameAs: ['https://instagram.com/shipping.labs'],
				},
			],
		},
	);
}