import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { BookCallButton } from '@/components/calendly/book-call-button';
import { ArrowUpRight } from 'lucide-react';
import type { Route } from './+types/calculators.cloud-cost-savings-calculator';
import { seo } from '@/lib/seo';
import { socialImage } from '@/data/site';
import { PageIntro } from '@/components/page-intro';
import { FaqList } from '@/components/catalog/faq-list';
import { ContactCallout } from '@/components/contact-callout';

const workloads = ['web app', 'data', 'AI/ML', 'storage', 'containers', 'serverless'];
const issues = [
	'idle instances',
	'oversized databases',
	'missing budgets',
	'heavy egress',
	'unmanaged AI tokens',
];

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'Cloud Cost Savings Calculator | Shipping Labs',
			description:
				'Sketch possible AWS, Azure or GCP savings from rightsizing and cleanup. Then get a written review from Shipping Labs.',
			image: socialImage,
		},
	);
}

export default function CloudCostSavingsPage() {
	const [provider, setProvider] = useState('AWS');
	const [spend, setSpend] = useState(5000);
	const [selectedWorkloads, setSelectedWorkloads] = useState(['web app']);
	const [alwaysOn, setAlwaysOn] = useState('yes');
	const [selectedIssues, setSelectedIssues] = useState<string[]>(['idle instances']);
	const [show, setShow] = useState(false);

	const result = useMemo(() => {
		let score = selectedIssues.length + (alwaysOn === 'yes' ? 2 : 0) + (selectedWorkloads.includes('AI/ML') ? 1 : 0);
		if (spend > 20000) score += 1;
		const level = score <= 2 ? 'low' : score <= 4 ? 'moderate' : 'meaningful';
		return {
			level,
			actions: [
				'Rightsize always-on environments that are not production',
				'Add budgets and alerts before the next invoice surprise',
				...selectedIssues.map(issue => `Review ${issue}`),
				selectedWorkloads.includes('AI/ML') ? 'Separate AI token spend from core app hosting' : 'Confirm storage lifecycle policies',
			].slice(0, 5),
		};
	}, [selectedIssues, alwaysOn, selectedWorkloads, spend]);

	function toggle(list: string[], value: string) {
		return list.includes(value) ? list.filter(item => item !== value) : [...list, value];
	}

	return (
		<>
			<PageIntro
				label="CLOUD COST"
				title="Where is cloud spend leaking?"
				description="A planning tool for possible savings from rightsizing, environment hygiene and architecture choices — indicative only."
			/>
			<section className="section catalog-section">
				<div className="calculator-panel">
					<div className="calculator-grid">
						<label>
							Cloud provider
							<select value={provider} onChange={e => setProvider(e.target.value)}>
								<option>AWS</option>
								<option>Azure</option>
								<option>GCP</option>
							</select>
						</label>
						<label>
							Approximate monthly spend (USD)
							<input type="number" min={100} value={spend} onChange={e => setSpend(Number(e.target.value))} />
						</label>
						<label>
							Dev/stage always on?
							<select value={alwaysOn} onChange={e => setAlwaysOn(e.target.value)}>
								<option value="yes">Yes</option>
								<option value="no">No</option>
							</select>
						</label>
					</div>
					<fieldset className="check-fieldset">
						<legend>Primary workloads</legend>
						<div className="check-grid">
							{workloads.map(item => (
								<label key={item} className="check-item">
									<input
										type="checkbox"
										checked={selectedWorkloads.includes(item)}
										onChange={() => setSelectedWorkloads(toggle(selectedWorkloads, item))}
									/>
									{item}
								</label>
							))}
						</div>
					</fieldset>
					<fieldset className="check-fieldset">
						<legend>Known issues</legend>
						<div className="check-grid">
							{issues.map(item => (
								<label key={item} className="check-item">
									<input
										type="checkbox"
										checked={selectedIssues.includes(item)}
										onChange={() => setSelectedIssues(toggle(selectedIssues, item))}
									/>
									{item}
								</label>
							))}
						</div>
					</fieldset>
					<button className="button primary" type="button" onClick={() => setShow(true)}>
						Sketch savings range <ArrowUpRight size={18} />
					</button>
					{show ? (
						<div className="calculator-result">
							<p className="micro-label">{provider.toUpperCase()} · ${spend.toLocaleString()}/MO</p>
							<strong>Qualitative savings potential: {result.level}</strong>
							<p>We do not promise a percentage. Next actions based on your answers:</p>
							<div className="simple-list">
								{result.actions.map(action => (
									<div key={action} className="belief-row">
										<span className="tiny-square" />
										<p>{action}</p>
									</div>
								))}
							</div>
							<div className="button-row">
								<Link className="button secondary" to="/services/cloud-cost-optimization">
									Cloud cost optimisation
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
						q: 'What usually drives surprise bills?',
						a: 'Idle environments, oversized databases, egress and unmanaged AI token usage.',
					},
					{
						q: 'How does AI usage show up?',
						a: 'Often as a separate line that grows with traffic. Budget it explicitly.',
					},
					{
						q: 'What does a review include?',
						a: 'A written look at architecture, environments and the highest-leverage cleanup — not a fake guaranteed discount.',
					},
				]}
			/>
			<ContactCallout />
		</>
	);
}
