import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { BookCallButton } from '@/components/calendly/book-call-button';
import { ArrowUpRight } from 'lucide-react';
import type { Route } from './+types/calculators.mvp-timeline-estimator';
import { seo } from '@/lib/seo';
import { socialImage } from '@/data/site';
import { PageIntro } from '@/components/page-intro';
import { FaqList } from '@/components/catalog/faq-list';
import { ContactCallout } from '@/components/contact-callout';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'MVP Timeline Estimator | Shipping Labs',
			description:
				'Estimate how many weeks your MVP may take, by platform, features and team shape. Indicative only — a written scope sets the real plan.',
			image: socialImage,
		},
	);
}

export default function MvpTimelinePage() {
	const [platform, setPlatform] = useState('Web');
	const [complexity, setComplexity] = useState('standard');
	const [integrations, setIntegrations] = useState('payments');
	const [design, setDesign] = useState('from scratch');
	const [pod, setPod] = useState('compact senior pod');
	const [startDate, setStartDate] = useState('');
	const [show, setShow] = useState(false);

	const phases = useMemo(() => {
		let build = complexity === 'light' ? 4 : complexity === 'heavy' ? 10 : 7;
		if (platform.includes('native')) build += 3;
		if (platform.includes('cross-platform') || platform.includes('iOS') || platform.includes('Android')) build += 2;
		if (integrations === 'many APIs') build += 3;
		else if (integrations !== 'none') build += 1;
		if (design === 'from scratch') build += 1;
		if (pod.includes('larger')) build -= 1;
		const scope = 1;
		const designWeeks = design === 'from scratch' ? 2 : 1;
		const qa = Math.max(1, Math.round(build / 4));
		const launch = platform === 'Web' ? 1 : 2;
		return [
			{ title: 'Consultation and scope', weeks: scope },
			{ title: 'Design', weeks: designWeeks },
			{ title: 'Build', weeks: Math.max(3, build) },
			{ title: 'QA', weeks: qa },
			{ title: 'Launch', weeks: launch },
		];
	}, [platform, complexity, integrations, design, pod]);

	const total = phases.reduce((sum, phase) => sum + phase.weeks, 0);

	return (
		<>
			<PageIntro
				label="TIMELINE"
				title="How long will a first version take?"
				description="A week-by-week view of discovery, design, build, QA and launch for the chosen scope. Indicative only."
			/>
			<section className="section catalog-section">
				<div className="calculator-panel">
					<div className="calculator-grid">
						<label>
							Platforms at launch
							<select value={platform} onChange={e => setPlatform(e.target.value)}>
								<option>Web</option>
								<option>iOS</option>
								<option>Android</option>
								<option>Cross-platform mobile</option>
								<option>Two native mobile apps</option>
								<option>Web + cross-platform mobile</option>
							</select>
						</label>
						<label>
							Feature complexity
							<select value={complexity} onChange={e => setComplexity(e.target.value)}>
								<option value="light">Light</option>
								<option value="standard">Standard</option>
								<option value="heavy">Heavy</option>
							</select>
						</label>
						<label>
							Integrations
							<select value={integrations} onChange={e => setIntegrations(e.target.value)}>
								<option value="none">None</option>
								<option value="payments">Payments</option>
								<option value="1–2 APIs">1–2 APIs</option>
								<option value="many APIs">Many APIs</option>
							</select>
						</label>
						<label>
							Design starting point
							<select value={design} onChange={e => setDesign(e.target.value)}>
								<option>from scratch</option>
								<option>existing design</option>
							</select>
						</label>
						<label>
							Team shape
							<select value={pod} onChange={e => setPod(e.target.value)}>
								<option>compact senior pod</option>
								<option>slightly larger pod</option>
							</select>
						</label>
						<label>
							Preferred start date (optional)
							<input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} />
						</label>
					</div>
					<button className="button primary" type="button" onClick={() => setShow(true)}>
						Estimate timeline <ArrowUpRight size={18} />
					</button>
					{show ? (
						<div className="calculator-result">
							<p className="micro-label">INDICATIVE PHASES</p>
							<strong>About {total} weeks end to end</strong>
							<div className="simple-list" style={{ marginTop: 18 }}>
								{phases.map(phase => (
									<div key={phase.title} className="belief-row">
										<span className="tiny-square" />
										<p>
											{phase.title}: {phase.weeks} week{phase.weeks === 1 ? '' : 's'}
										</p>
									</div>
								))}
							</div>
							{startDate ? (
								<p className="section-copy">
									If you start on {startDate}, plan for roughly {total} weeks afterward — store review and
									client feedback can move the calendar.
								</p>
							) : null}
							<p className="section-copy">
								Cost band teaser:{' '}
								<Link className="inline-link" to="/app-cost-calculator">
									run the app cost calculator
								</Link>
								.
							</p>
							<BookCallButton className="button primary">Book a free call <ArrowUpRight size={18} /></BookCallButton>
						</div>
					) : null}
				</div>
			</section>
			<FaqList
				items={[
					{
						q: 'What is a typical MVP range?',
						a: 'Focused first versions are often measured in weeks to a few months. The written scope sets the real plan.',
					},
					{
						q: 'Is cross-platform faster than native?',
						a: 'Often for a single codebase launch. Two native apps usually take longer.',
					},
					{
						q: 'Do store reviews affect the calendar?',
						a: 'Yes. Review times vary and are outside our control.',
					},
				]}
			/>
			<ContactCallout />
		</>
	);
}
