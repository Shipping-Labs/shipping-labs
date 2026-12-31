import type { Route } from './+types/home';
import { seo } from '@/lib/seo';
import { socialImage, studioSocialSameAs } from '@/data/site';
import { Hero } from '@/components/home/hero';
import { ServiceList } from '@/components/services/service-list';
import { StudioBentoSection } from '@/components/home/studio-bento-section';
import { ProjectSteps } from '@/components/process/project-steps';
import { HomeContactSection } from '@/components/home/home-contact-section';
import { DemoBuildsSection } from '@/components/start/demo-builds-section';
import { homeLandingSteps } from '@/data/home-landing';
import { Reveal } from '@/components/home/reveal';
import { MotionConfig } from 'framer-motion';

export default function HomePage() {
	return (
		<MotionConfig reducedMotion="user">
			<div className="landing-page">
				<Hero />
				<Reveal>
					<ServiceList preview landing />
				</Reveal>
				<Reveal>
					<StudioBentoSection />
				</Reveal>
				<Reveal>
					<DemoBuildsSection showStartLink />
				</Reveal>
				<Reveal>
					<ProjectSteps preview landing steps={[...homeLandingSteps]} />
				</Reveal>
				<Reveal>
					<HomeContactSection />
				</Reveal>
			</div>
		</MotionConfig>
	);
}

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'AI & Custom Software Development Studio | Shipping Labs',
			description:
				'Shipping Labs is a Mumbai software studio building software products, AI automations and chatbots, web and mobile apps, and modernising legacy systems—so businesses launch faster and cut manual work.',
			image: socialImage,
			jsonLd: [
				{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'Shipping Labs' },
				{
					'@context': 'https://schema.org',
					'@type': 'Organization',
					name: 'Shipping Labs',
					description: 'Software products, AI automation, web and mobile apps, and legacy modernisation for growing businesses.',
					sameAs: studioSocialSameAs(),
				},
			],
		},
	);
}