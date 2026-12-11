import type { LucideIcon } from 'lucide-react';
import {
	BarChart3,
	BookOpen,
	Calendar,
	FileText,
	Globe,
	LineChart,
	Megaphone,
	MessageCircle,
	PenLine,
	Search,
	Share2,
	Tag,
	Users,
} from 'lucide-react';
import type { DigitalGrowthPageData } from '@/data/catalog/flagships/digital-growth-flagship-data';

const ICONS: Record<string, readonly LucideIcon[]> = {
	'digital-marketing': [Megaphone, Tag, LineChart, Users, BarChart3, Globe],
	'seo-services': [Search, Globe, FileText, Megaphone, BarChart3, Tag],
	'social-media-marketing': [Share2, MessageCircle, Calendar, Users, BarChart3, Megaphone],
	'content-marketing': [BookOpen, PenLine, FileText, Globe, BarChart3, Calendar],
};

export function GrowthTypesGrid({ slug, data }: { slug: string; data: DigitalGrowthPageData }) {
	const icons = ICONS[slug] ?? ICONS['digital-marketing']!;

	return (
		<section className="cxp-band-dark cxp-wrap" id="types">
			<p className="eyebrow">{data.typesEyebrow}</p>
			<h2 className="cxp-h2">{data.typesH2}</h2>
			<ul className="cxp-chatbot-types-grid">
				{data.types.map((item, i) => {
					const Icon = icons[i] ?? Megaphone;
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