import { useState } from 'react';
import { CHATBOT_OFFERINGS } from '@/data/catalog/flagships/chatbot-page-data';
import { ChatbotOfferingMockup } from '@/components/catalog-experience/chatbot/chatbot-offering-mockups';

export function ChatbotOfferingsSection() {
	const [activeId, setActiveId] = useState(CHATBOT_OFFERINGS[0].id);
	const active = CHATBOT_OFFERINGS.find(o => o.id === activeId) ?? CHATBOT_OFFERINGS[0];

	return (
		<section className="cxp-band-dark cxp-wrap" id="problems">
			<p className="eyebrow">OUR SERVICES</p>
			<h2 className="cxp-h2">Our AI chatbot development services</h2>
			<p className="cxp-lede cxp-lede--on-dark cxp-design-lede">
				Discovery through architecture, customization, generative assistants, secure launch, and ongoing
				support—scoped to your channels, data, and ops team.
			</p>
			<div className="cxp-problems cxp-problems--numbered">
				<div className="cxp-offerings-list" role="tablist" aria-label="Chatbot services">
					{CHATBOT_OFFERINGS.map(o => {
						const on = activeId === o.id;
						return (
							<button
								key={o.id}
								type="button"
								role="tab"
								aria-selected={on}
								className={on ? 'cxp-offering-item on' : 'cxp-offering-item'}
								onClick={() => setActiveId(o.id)}
							>
								<span className="cxp-offering-index">{o.index}</span>
								<span className="cxp-offering-copy">
									<strong>{o.title}</strong>
									{on ? <span className="cxp-offering-detail">{o.detail}</span> : null}
								</span>
							</button>
						);
					})}
				</div>
				<div className="cxp-problems-divider" aria-hidden />
				<div className="cxp-problems-panel" role="tabpanel" key={active.id}>
					<ChatbotOfferingMockup id={active.id} />
				</div>
			</div>
		</section>
	);
}