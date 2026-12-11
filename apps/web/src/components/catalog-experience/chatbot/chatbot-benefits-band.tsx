import {
	BarChart3,
	DollarSign,
	Gauge,
	MessageCircleHeart,
	TrendingUp,
	Users,
} from 'lucide-react';
import { CHATBOT_BUSINESS_BENEFITS } from '@/data/catalog/flagships/chatbot-page-data';

const ICONS = [Gauge, MessageCircleHeart, TrendingUp, DollarSign, Users, BarChart3] as const;

export function ChatbotBenefitsBand() {
	return (
		<section className="cxp-chatbot-benefits-band cxp-band-full" id="benefits">
			<div className="cxp-wrap">
				<p className="eyebrow cxp-chatbot-benefits-eyebrow">WHY IT MATTERS</p>
				<h2 className="cxp-h2 cxp-chatbot-benefits-title">
					Business benefits of{' '}
					<span className="cxp-h2-accent">custom AI chatbots</span>
				</h2>
				<div className="cxp-chatbot-benefits-grid">
					{CHATBOT_BUSINESS_BENEFITS.map((item, i) => {
						const Icon = ICONS[i] ?? Gauge;
						return (
							<article key={item.id} className="cxp-chatbot-benefit-card">
								<Icon size={28} strokeWidth={1.5} aria-hidden />
								<h3>{item.title}</h3>
								<p>{item.body}</p>
							</article>
						);
					})}
				</div>
			</div>
		</section>
	);
}