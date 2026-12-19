import type { Route } from './+types/home';
import { seo } from '@/lib/seo';
import { socialImage, studioSocialSameAs } from '@/data/site';
import { Hero } from '@/components/home/hero';
import { ServiceList } from '@/components/services/service-list';
import { StudioBentoSection } from '@/components/home/studio-bento-section';
import { ProjectSteps } from '@/components/process/project-steps';
import { HomeContactSection } from '@/components/home/home-contact-section';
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
				'Shipping Labs builds AI features, chatbots and custom software on your data, plus web and mobile apps. Written scope first, code you own.',
			image: socialImage,
			jsonLd: [
				{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'Shipping Labs' },
				{
					'@context': 'https://schema.org',
					'@type': 'Organization',
					name: 'Shipping Labs',
					description: 'Custom software, web and mobile apps, and AI help for businesses.',
					sameAs: studioSocialSameAs(),
				},
			],
		},
	);
}