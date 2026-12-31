import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { BookCallButton } from '@/components/calendly/book-call-button';
import { ArrowUpRight } from 'lucide-react';
import type { Route } from './+types/calculators.dev-team-cost-calculator';
import { seo } from '@/lib/seo';
import { socialImage } from '@/data/site';
import { PageIntro } from '@/components/page-intro';
import { FaqList } from '@/components/catalog/faq-list';
import { ContactCallout } from '@/components/contact-callout';

const roles = [
	'product designer',
	'full-stack',
	'mobile',
	'AI',
	'QA',
	'DevOps',
	'part-time CTO support',
];

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'Development Team Cost Calculator | Shipping Labs',
			description:
				'Compare the annual cost of hiring in-house with a Shipping Labs engagement. Use it to plan, then get a written proposal.',
			image: socialImage,
		},
	);
}

export default function DevTeamCostPage() {
	const [selectedRoles, setSelectedRoles] = useState(['full-stack', 'product designer']);
	const [months, setMonths] = useState(12);
	const [location, setLocation] = useState('US');
	const [salary, setSalary] = useState('');
	const [show, setShow] = useState(false);

	const result = useMemo(() => {
		const salaryNumber = Number(salary);
		const annualised = Number.isFinite(salaryNumber) && salaryNumber > 0 ? salaryNumber * selectedRoles.length * (months / 12) : null;
		return {
			annualised,
			extras: ['recruiting time', 'benefits', 'equipment', 'management', 'time-to-hire'],
		};
	}, [salary, selectedRoles, months]);

	function toggle(value: string) {
		setSelectedRoles(prev => (prev.includes(value) ? prev.filter(item => item !== value) : [...prev, value]));
	}

	return (
		<>
			<PageIntro
				label="TEAM COST"
				title="What does a product team cost over a year?"
				description="A planning comparison between hiring in-house and working with Shipping Labs, using placeholders for our seat rates."
			/>
			<section className="section catalog-section">
				<div className="calculator-panel">
					<fieldset className="check-fieldset">
						<legend>Roles needed</legend>
						<div className="check-grid">
							{roles.map(item => (
								<label key={item} className="check-item">
									<input type="checkbox" checked={selectedRoles.includes(item)} onChange={() => toggle(item)} />
									{item}
								</label>
							))}
						</div>
					</fieldset>
					<div className="calculator-grid">
						<label>
							Number of months
							<input type="number" min={1} max={36} value={months} onChange={e => setMonths(Number(e.target.value))} />
						</label>
						<label>
							In-house location for comparison
							<select value={location} onChange={e => setLocation(e.target.value)}>
								<option>US</option>
								<option>UK</option>
								<option>EU</option>
								<option>India</option>
								<option>Other</option>
							</select>
						</label>
						<label>
							Expected local salary per role / year (optional, USD)
							<input
								type="number"
								min={0}
								value={salary}
								onChange={e => setSalary(e.target.value)}
								placeholder="Leave blank to skip salary math"
							/>
						</label>
					</div>
					<button className="button primary" type="button" onClick={() => setShow(true)}>
						Compare options <ArrowUpRight size={18} />
					</button>
					{show ? (
						<div className="calculator-result">
							<p className="micro-label">{location} · {months} MONTHS · {selectedRoles.length} ROLES</p>
							{result.annualised ? (
								<strong>Simple annualised in-house salary math: ${result.annualised.toLocaleString()}</strong>
							) : (
								<strong>No salary entered — showing cost categories only, not invented benchmarks.</strong>
							)}
							<p>Extra in-house costs to consider (categories, not fake percentages):</p>
							<div className="tag-list stack-tags">
								{result.extras.map(item => (
									<span key={item}>{item.toUpperCase()}</span>
								))}
							</div>
							<p className="section-copy">
								Shipping Labs options: fixed-scope project via{' '}
								<Link className="inline-link" to="/pricing">
									planning bands
								</Link>
								, or dedicated capacity at{' '}
								<span>[PLACEHOLDER: dedicated developer monthly rate card]</span>.
							</p>
							<div className="button-row">
								<Link className="button secondary" to="/hire-developers">
									Hire developers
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
						q: 'Staff augmentation vs a scoped project?',
						a: 'Augmentation adds capacity inside your process. A scoped project starts from a written brief and a defined first version.',
					},
					{
						q: 'How do time zones work?',
						a: 'We agree overlap with US, UK and EU teams in the written way of working.',
					},
					{
						q: 'Who manages the work?',
						a: 'For dedicated seats, you can manage day to day. For scoped projects, we drive delivery against the written scope.',
					},
				]}
			/>
			<ContactCallout />
		</>
	);
}
