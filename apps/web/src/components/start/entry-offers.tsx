import { Link } from 'react-router';
import { ArrowUpRight, Check } from 'lucide-react';
import { BookCallButton } from '@/components/calendly/book-call-button';
import { ProposalFormLink } from '@/components/contact/proposal-form-link';
import { aiOpsOffer, entryOffers } from '@/data/entry-offers';
import type { VisitorCurrency } from '@/lib/visitor-currency';

/** Three fixed-price ways to start. `compact` hides the include lists (pricing page). */
export function EntryOffers({
	currency,
	compact = false,
	eyebrow = 'WAYS TO START',
	title = 'Start small. See it working in weeks.',
	lede = 'Three fixed-price ways to start, each with a clear result and a date.',
	showMoreLink = false,
}: {
	currency: VisitorCurrency;
	compact?: boolean;
	eyebrow?: string;
	title?: string;
	lede?: string;
	showMoreLink?: boolean;
}) {
	const price = (o: { usd: string; inr: string }) => (currency === 'INR' ? o.inr : o.usd);

	return (
		<section className="section offers-section" id="ways-to-start">
			<div className="section-heading">
				<div>
					<p className="eyebrow">{eyebrow}</p>
					<h2>{title}</h2>
				</div>
				<p>{lede}</p>
			</div>

			<div className="offer-grid">
				{entryOffers.map(offer => (
					<article
						key={offer.id}
						className={`offer-card${offer.id === 'workflow' ? ' offer-card--featured' : ''}`}
					>
						<div className="offer-card-top">
							<span className="micro-label">
								{offer.id === 'workflow' ? 'MOST CLIENTS START HERE' : `STEP ${offer.step}`}
							</span>
							<h3>{offer.title}</h3>
							<p className="offer-price">
								<strong>{price(offer)}</strong>
								<span>{offer.timing}</span>
							</p>
							<p className="offer-body">{offer.body}</p>
						</div>
						{compact ? null : (
							<ul className="offer-includes">
								{offer.includes.map(item => (
									<li key={item}>
										<Check size={14} aria-hidden />
										{item}
									</li>
								))}
							</ul>
						)}
						<div className="offer-cta">
							{offer.cta === 'book' ? (
								<BookCallButton className="button secondary">
									Book the free check <ArrowUpRight size={16} />
								</BookCallButton>
							) : (
								<ProposalFormLink
									className={offer.id === 'workflow' ? 'button primary' : 'button secondary'}
								/>
							)}
						</div>
					</article>
				))}
			</div>

			<div className="offer-ops">
				<div>
					<strong>{aiOpsOffer.title}</strong>
					<p>{aiOpsOffer.body}</p>
				</div>
				<span className="offer-ops-price">{price(aiOpsOffer)}</span>
			</div>

			{showMoreLink ? (
				<p className="section-copy offer-more">
					Prefer to see it first?{' '}
					<Link className="text-link" to="/start#demo-builds">
						Watch the demo builds <ArrowUpRight size={14} />
					</Link>
				</p>
			) : null}
		</section>
	);
}
