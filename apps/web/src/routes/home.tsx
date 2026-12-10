import type { Route } from './+types/home';
import { seo } from '@/lib/seo';
import { socialImage } from '@/data/site';
import { Hero } from '@/components/home/hero';
import { ServiceList } from '@/components/services/service-list';
import { ProjectSteps } from '@/components/process/project-steps';
import { PlanningBands } from '@/components/pricing/planning-bands';
import { ContactCallout } from '@/components/contact-callout';
import { Reveal } from '@/components/home/reveal';
import { MotionConfig } from 'framer-motion';

export default function HomePage() { return <MotionConfig reducedMotion="user"><Hero/><Reveal><ServiceList preview/></Reveal><Reveal><ProjectSteps preview/></Reveal><Reveal><PlanningBands preview/></Reveal><Reveal><ContactCallout/></Reveal></MotionConfig>; }
export function meta({ matches, location }: Route.MetaArgs) {
 return seo({ matches, location }, { title: 'Shipping Labs — Digital products and technology', description: 'Explore software engineering, web and mobile apps, AI, cloud and digital services from Shipping Labs. Start a conversation about your project.', image: socialImage, jsonLd: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'Shipping Labs' }, { '@context': 'https://schema.org', '@type': 'Organization', name: 'Shipping Labs', description: 'Digital products, software and technology services.', sameAs: ['https://instagram.com/shipping.labs'] }] });
}
