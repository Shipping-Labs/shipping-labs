import {
	BookOpen,
	Building2,
	Headphones,
	Hotel,
	Languages,
	MessageCircle,
	ShoppingBag,
	Sparkles,
	Target,
} from 'lucide-react';
import { CHATBOT_SOLUTION_TYPES } from '@/data/catalog/flagships/chatbot-page-data';

const TYPE_ICONS = [
	Headphones,
	BookOpen,
	Sparkles,
	MessageCircle,
	ShoppingBag,
	Building2,
	Target,
	Languages,
	Hotel,
] as const;

export function ChatbotTypesGrid() {
	return (
		<section className="cxp-band-dark cxp-wrap" id="chatbot-types">
			<p className="eyebrow">SOLUTION TYPES</p>
			<h2 className="cxp-h2">Chatbots we build for real jobs</h2>
			<p className="cxp-lede cxp-lede--on-dark cxp-design-lede">
				Pick the job—not a generic “AI chat” bucket. We scope channels, integrations, and guardrails per type.
			</p>
			<ul className="cxp-chatbot-types-grid">
				{CHATBOT_SOLUTION_TYPES.map((item, i) => {
					const Icon = TYPE_ICONS[i] ?? Sparkles;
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