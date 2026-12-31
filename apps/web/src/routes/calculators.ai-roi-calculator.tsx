import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { BookCallButton } from '@/components/calendly/book-call-button';
import { ArrowUpRight } from 'lucide-react';
import type { Route } from './+types/calculators.ai-roi-calculator';
import { seo } from '@/lib/seo';
import { socialImage } from '@/data/site';
import { PageIntro } from '@/components/page-intro';
import { FaqList } from '@/components/catalog/faq-list';
import { ContactCallout } from '@/components/contact-callout';

const bands: Record<string, number> = {
	'$10k–$25k': 17500,
	'$25k–$50k': 37500,
	'$50k–$100k': 75000,
	'$100k+': 120000,
	'Not sure': 37500,
};

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'AI ROI Calculator | Shipping Labs',
			description:
				'Estimate hours saved, running cost and payback for an AI workflow. Then talk to Shipping Labs about a scoped pilot that measures the real number.',
			image: socialImage,
		},
	);
}

export default function AiRoiCalculatorPage() {
	const [processName, setProcessName] = useState('Document review');
	const [volume, setVolume] = useState(200);
	const [minutes, setMinutes] = useState(15);
	const [hourly, setHourly] = useState(40);
	const [coverage, setCoverage] = useState(60);
	const [reviewMinutes, setReviewMinutes] = useState(3);
	const [band, setBand] = useState('$25k–$50k');
	const [monthlyModel, setMonthlyModel] = useState(500);
	const [show, setShow] = useState(false);

	const result = useMemo(() => {
		const currentHours = (volume * minutes) / 60;
		const automatedHours = (volume * (minutes * (coverage / 100))) / 60;
		const remainingReview = (volume * reviewMinutes) / 60;
		const hoursSaved = Math.max(0, automatedHours - remainingReview);
		const monthlyValue = hoursSaved * hourly;
		const build = bands[band] ?? 37500;
		const monthlyCost = monthlyModel;
		const netMonthly = monthlyValue - monthlyCost;
		const payback12 = netMonthly > 0 ? build / netMonthly : null;
		return { currentHours, hoursSaved, monthlyValue, build, monthlyCost, netMonthly, payback12 };
	}, [volume, minutes, hourly, coverage, reviewMinutes, band, monthlyModel]);

	return (
		<>
			<PageIntro
				label="AI ROI"
				title="What is the payback on an AI workflow?"
				description="A simple model for hours saved, cost to build and run, and 12- and 36-month payback — not a guarantee."
			/>
			<section className="section catalog-section">
				<div className="calculator-panel">
					<div className="calculator-grid">
						<label>
							Process name
							<input value={processName} onChange={e => setProcessName(e.target.value)} />
						</label>
						<label>
							Volume per month
							<input type="number" min={1} value={volume} onChange={e => setVolume(Number(e.target.value))} />
						</label>
						<label>
							Minutes currently spent per item
							<input type="number" min={1} value={minutes} onChange={e => setMinutes(Number(e.target.value))} />
						</label>
						<label>
							Fully loaded cost per hour (USD)
							<input type="number" min={1} value={hourly} onChange={e => setHourly(Number(e.target.value))} />
						</label>
						<label>
							Estimated automation coverage (%)
							<input type="number" min={1} max={100} value={coverage} onChange={e => setCoverage(Number(e.target.value))} />
						</label>
						<label>
							Human review minutes remaining per item
							<input
								type="number"
								min={0}
								value={reviewMinutes}
								onChange={e => setReviewMinutes(Number(e.target.value))}
							/>
						</label>
						<label>
							Indicative build band
							<select value={band} onChange={e => setBand(e.target.value)}>
								{Object.keys(bands).map(item => (
									<option key={item}>{item}</option>
								))}
							</select>
						</label>
						<label>
							Estimated model / infra cost per month (USD)
							<input
								type="number"
								min={0}
								value={monthlyModel}
								onChange={e => setMonthlyModel(Number(e.target.value))}
							/>
						</label>
					</div>
					<button className="button primary" type="button" onClick={() => setShow(true)}>
						Estimate payback <ArrowUpRight size={18} />
					</button>
					{show ? (
						<div className="calculator-result">
							<p className="micro-label">FOR {processName.toUpperCase()}</p>
							<strong>
								~{result.hoursSaved.toFixed(1)} hours / month potentially saved
							</strong>
							<p>
								Labour value about ${result.monthlyValue.toFixed(0)} / month before model cost. Indicative build
								midpoint ${result.build.toLocaleString()}. Net after model cost ~$
								{result.netMonthly.toFixed(0)} / month.
							</p>
							<p className="section-copy">
								{result.payback12
									? `Indicative payback around ${result.payback12.toFixed(1)} months if assumptions hold. Over 36 months, cumulative net depends on volume and model pricing staying stable.`
									: 'With these inputs, monthly net is not positive — AI may not be worth it yet, or the process needs a smaller pilot.'}
							</p>
							<p className="section-copy">
								Assumptions and risks: accuracy, change management, data readiness, and model price changes.
							</p>
							<div className="button-row">
								<Link className="button secondary" to="/services/ai-consulting">
									AI consulting
								</Link>
								<BookCallButton className="button primary">Book a free call <ArrowUpRight size={18} /></BookCallButton>
							</div>
						</div>
					) : null}
				</div>
			</section>
			<FaqList
				items={[
					{
						q: 'When is AI not worth it?',
						a: 'When volume is low, data is messy, or human review still dominates the cost.',
					},
					{
						q: 'Why does running cost matter?',
						a: 'Model and infrastructure spend continues after launch. A cheap build with expensive inference is not a win.',
					},
					{
						q: 'How should a pilot be measured?',
						a: 'Pick one metric, one workflow, and a time box. Compare against the current baseline before expanding.',
					},
				]}
			/>
			<ContactCallout />
		</>
	);
}
