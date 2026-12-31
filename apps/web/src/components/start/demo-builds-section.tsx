import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { InvoiceCaptureMockup } from '@/components/catalog-experience/sections/mockups/invoice-capture-mockup';
import { LeadInboxMockup } from '@/components/catalog-experience/sections/mockups/lead-inbox-mockup';
import { SupportInboxMockup } from '@/components/catalog-experience/sections/mockups/support-inbox-mockup';
import '@/components/catalog-experience/catalog-xp.css';

const DEMOS = [
	{
		id: 'leads',
		title: 'Lead follow-up',
		replaces: 'Copying form and email enquiries into a CRM, then remembering to reply.',
		saves: 'About 6 hours a week in this demo scenario',
		Mockup: LeadInboxMockup,
	},
	{
		id: 'invoices',
		title: 'Invoice entry',
		replaces: 'Retyping supplier bills line by line into the books.',
		saves: 'About 8 hours a week in this demo scenario',
		Mockup: InvoiceCaptureMockup,
	},
	{
		id: 'support',
		title: 'Support inbox sorting',
		replaces: 'Reading every message to decide who handles it and what to reply.',
		saves: 'About 10 hours a week in this demo scenario',
		Mockup: SupportInboxMockup,
	},
] as const;

/**
 * Demo builds with sample data — shown as proof of approach, never as client work.
 */
export function DemoBuildsSection({ showStartLink = false }: { showStartLink?: boolean }) {
	const [activeId, setActiveId] = useState<(typeof DEMOS)[number]['id']>(DEMOS[0].id);
	const active = DEMOS.find(d => d.id === activeId) ?? DEMOS[0];
	const { Mockup } = active;

	return (
		<section className="section demo-builds catalog-xp" id="demo-builds">
			<div className="section-heading">
				<div>
					<p className="eyebrow">DEMO BUILDS</p>
					<h2>See the kind of workflow we build.</h2>
				</div>
				<p>
					Working demos with sample data—not client projects. Pick one to watch it run.
				</p>
			</div>

			<div className="cxp-problems demo-builds-grid">
				<div className="cxp-problems-list" role="tablist" aria-label="Demo builds">
					{DEMOS.map(d => (
						<button
							key={d.id}
							type="button"
							role="tab"
							aria-selected={activeId === d.id}
							className={activeId === d.id ? 'on' : undefined}
							onClick={() => setActiveId(d.id)}
						>
							<strong>{d.title}</strong>
							<span>Replaces: {d.replaces}</span>
							<em className="demo-builds-saves">{d.saves}</em>
						</button>
					))}
				</div>
				<div className="cxp-problems-divider" aria-hidden />
				<div className="cxp-problems-panel" role="tabpanel">
					<span className="demo-builds-badge">Demo build · sample data</span>
					<Mockup key={active.id} />
				</div>
			</div>

			{showStartLink ? (
				<p className="section-copy demo-builds-more">
					Want one of these for your team?{' '}
					<Link className="text-link" to="/start">
						See fixed-price ways to start <ArrowUpRight size={14} />
					</Link>
				</p>
			) : null}
		</section>
	);
}
