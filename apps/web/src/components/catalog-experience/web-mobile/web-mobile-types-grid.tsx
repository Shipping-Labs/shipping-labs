import type { LucideIcon } from 'lucide-react';
import {
	Activity,
	BarChart3,
	Cloud,
	FormInput,
	Gauge,
	Globe,
	LayoutTemplate,
	Lock,
	MapPin,
	Palette,
	Plug,
	Rocket,
	Server,
	Shield,
	Smartphone,
	Users,
	Wifi,
	Zap,
} from 'lucide-react';
import type { WebMobilePageData } from '@/data/catalog/flagships/web-mobile-flagship-data';

const ICONS: Record<string, readonly LucideIcon[]> = {
	'mobile-app-development': [Smartphone, Wifi, Zap, Gauge, Activity, Plug],
	'website-development': [Globe, Palette, BarChart3, FormInput, MapPin, Shield],
	'web-application-development': [Lock, Users, Server, Cloud, BarChart3, Rocket],
	'custom-web-development': [Plug, Shield, BarChart3, Users, FormInput, Rocket],
	'landing-pages': [LayoutTemplate, Gauge, Smartphone, BarChart3, Shield, Zap],
};

export function WebMobileTypesGrid({ slug, data }: { slug: string; data: WebMobilePageData }) {
	const icons = ICONS[slug] ?? ICONS['website-development']!;

	return (
		<section className="cxp-band-dark cxp-wrap" id="types">
			<p className="eyebrow">{data.typesEyebrow}</p>
			<h2 className="cxp-h2">{data.typesH2}</h2>
			<ul className="cxp-chatbot-types-grid">
				{data.types.map((item, i) => {
					const Icon = icons[i] ?? Globe;
					return (
						<li key={item.title} className="cxp-chatbot-types-cell">
							<div className="cxp-chatbot-types-title">
								<Icon size={20} strokeWidth={1.5} aria-hidden className="cxp-chatbot-types-icon" />
								<h3>{item.title}</h3>
							</div>
							<p>{item.body}</p>
						</li>
					);
				})}
			</ul>
		</section>
	);
}