import type { ProblemId } from '@/data/catalog/flagships/ai-development';

export function ProblemMockup({ id }: { id: ProblemId }) {
	switch (id) {
		case 'invoices':
			return (
				<div className="cxp-mock cxp-mock-invoice">
					<p className="cxp-mock-title">Example · Invoice capture</p>
					<div className="cxp-mock-fields">
						{['Vendor', 'Invoice #', 'Amount', 'Cost center'].map((label, i) => (
							<label key={label} style={{ animationDelay: `${i * 0.15}s` }}>
								<span>{label}</span>
								<span className="cxp-mock-fill" />
							</label>
						))}
					</div>
				</div>
			);
		case 'claims':
			return (
				<div className="cxp-mock cxp-mock-claims">
					<p className="cxp-mock-title">Example · Claims queue</p>
					<div className="cxp-mock-cols">
						<div>
							<strong>Approve</strong>
							<ul>
								<li>CLM-1042 · Standard repair</li>
								<li>CLM-1048 · Glass only</li>
							</ul>
						</div>
						<div>
							<strong>Review</strong>
							<ul>
								<li>CLM-1039 · Missing photos</li>
							</ul>
						</div>
					</div>
				</div>
			);
		case 'demand':
			return (
				<div className="cxp-mock cxp-mock-chart">
					<p className="cxp-mock-title">Example · Weekly demand</p>
					<div className="cxp-bars" aria-hidden>
						{[42, 58, 51, 72, 65, 80, 74].map((h, i) => (
							<span key={i} style={{ height: `${h}%` }} />
						))}
					</div>
					<p className="cxp-mock-caption">SKU family · next 8 weeks</p>
				</div>
			);
		case 'answers':
			return (
				<div className="cxp-mock cxp-mock-chat">
					<p className="cxp-mock-title">Example · Policy assistant</p>
					<div className="cxp-bubble cxp-bubble-q">Do we cover weekend delivery?</div>
					<div className="cxp-bubble cxp-bubble-a">
						Weekend delivery is included on Enterprise plans. Cite: Service Schedule §4.2
					</div>
				</div>
			);
		case 'churn':
			return (
				<div className="cxp-mock cxp-mock-churn">
					<p className="cxp-mock-title">Example · Account signals</p>
					<ul>
						<li>
							<span>Northwind Ltd</span> <em>Usage down · support spike</em>
						</li>
						<li>
							<span>Blue Harbor</span> <em>Renewal in 21 days</em>
						</li>
					</ul>
				</div>
			);
		default:
			return null;
	}
}