import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { BookCallButton } from '@/components/calendly/book-call-button';
import { ArrowUpRight } from 'lucide-react';
import { planningBands } from '@/data/catalog';

const products = [
	'Web app',
	'Marketing website',
	'Mobile app',
	'Web + mobile',
	'Marketplace',
	'SaaS platform',
	'AI-powered product',
	'Not sure',
];
const platforms = [
	'Web',
	'iOS',
	'Android',
	'Both mobile as one cross-platform codebase',
	'Both mobile as two native apps',
];
const sizes = [
	'Focused first version',
	'Broader product',
	'More than one surface',
	'Phased platform',
];
const features = [
	'Accounts and access',
	'Payments or subscriptions',
	'Admin dashboard',
	'Search and filters',
	'Bookings or scheduling',
	'Live tracking',
	'Messaging',
	'Marketplace (two-sided)',
	'AI features',
	'Third-party integrations',
	'Content CMS',
	'Analytics',
];
const designs = ['Standard, clean UI', 'Custom visual design', 'Design system with motion'];
const constraints = [
	'None yet',
	'Payments compliance',
	'Health or privacy rules',
	'Financial KYC',
	'Offline use',
	'Existing system to integrate',
];

function scoreBand(input: {
	product: string;
	platform: string;
	size: string;
	features: string[];
	design: string;
	constraints: string[];
}) {
	let score = 0;
	if (input.product.includes('Marketplace') || input.product.includes('SaaS') || input.product.includes('AI')) score += 2;
	if (input.product.includes('Web + mobile')) score += 1;
	if (input.platform.includes('two native')) score += 2;
	if (input.platform.includes('cross-platform')) score += 1;
	if (input.size === 'Focused first version') score += 0;
	if (input.size === 'Broader product') score += 1;
	if (input.size === 'More than one surface') score += 2;
	if (input.size === 'Phased platform') score += 3;
	score += Math.min(4, Math.floor(input.features.length / 2));
	if (input.design.includes('Design system')) score += 2;
	else if (input.design.includes('Custom')) score += 1;
	score += input.constraints.filter(c => c !== 'None yet').length;
	const bandIndex = score <= 3 ? 0 : score <= 7 ? 1 : score <= 11 ? 2 : 3;
	const position = score % 3 === 0 ? 'lower' : score % 3 === 1 ? 'middle' : 'upper';
	const drivers = [
		input.size,
		input.features.length ? `${input.features.length} feature areas` : 'limited feature set',
		input.design,
		...input.constraints.filter(c => c !== 'None yet').slice(0, 2),
	];
	return { band: planningBands[bandIndex], position, drivers };
}

export function AppCostCalculator() {
	const [product, setProduct] = useState(products[0]);
	const [platform, setPlatform] = useState(platforms[0]);
	const [size, setSize] = useState(sizes[0]);
	const [selectedFeatures, setSelectedFeatures] = useState<string[]>(['Accounts and access']);
	const [design, setDesign] = useState(designs[0]);
	const [selectedConstraints, setSelectedConstraints] = useState<string[]>(['None yet']);
	const [submitted, setSubmitted] = useState(false);

	const result = useMemo(
		() =>
			scoreBand({
				product,
				platform,
				size,
				features: selectedFeatures,
				design,
				constraints: selectedConstraints,
			}),
		[product, platform, size, selectedFeatures, design, selectedConstraints],
	);

	function toggle(list: string[], value: string, exclusiveNone = false) {
		if (exclusiveNone && value === 'None yet') return ['None yet'];
		const withoutNone = list.filter(item => item !== 'None yet');
		if (withoutNone.includes(value)) {
			const next = withoutNone.filter(item => item !== value);
			return next.length ? next : exclusiveNone ? ['None yet'] : [];
		}
		return exclusiveNone ? [...withoutNone, value] : [...list, value];
	}

	return (
		<div className="calculator-panel">
			<div className="calculator-grid">
				<label>
					What are you building?
					<select value={product} onChange={e => setProduct(e.target.value)}>
						{products.map(item => (
							<option key={item}>{item}</option>
						))}
					</select>
				</label>
				<label>
					Platforms
					<select value={platform} onChange={e => setPlatform(e.target.value)}>
						{platforms.map(item => (
							<option key={item}>{item}</option>
						))}
					</select>
				</label>
				<label>
					First-release size
					<select value={size} onChange={e => setSize(e.target.value)}>
						{sizes.map(item => (
							<option key={item}>{item}</option>
						))}
					</select>
				</label>
				<label>
					Design depth
					<select value={design} onChange={e => setDesign(e.target.value)}>
						{designs.map(item => (
							<option key={item}>{item}</option>
						))}
					</select>
				</label>
			</div>

			<fieldset className="check-fieldset">
				<legend>Feature areas</legend>
				<div className="check-grid">
					{features.map(item => (
						<label key={item} className="check-item">
							<input
								type="checkbox"
								checked={selectedFeatures.includes(item)}
								onChange={() => setSelectedFeatures(toggle(selectedFeatures, item))}
							/>
							{item}
						</label>
					))}
				</div>
			</fieldset>

			<fieldset className="check-fieldset">
				<legend>Extra constraints</legend>
				<div className="check-grid">
					{constraints.map(item => (
						<label key={item} className="check-item">
							<input
								type="checkbox"
								checked={selectedConstraints.includes(item)}
								onChange={() => setSelectedConstraints(toggle(selectedConstraints, item, true))}
							/>
							{item}
						</label>
					))}
				</div>
			</fieldset>

			<button className="button primary" type="button" onClick={() => setSubmitted(true)}>
				Estimate planning band <ArrowUpRight size={18} />
			</button>

			{submitted ? (
				<div className="calculator-result">
					<p className="micro-label">INDICATIVE RESULT</p>
					<strong>
						{result.band.range} — {result.band.label}
					</strong>
					<p>
						Likely the {result.position} part of the band, based on your answers. This is not a quote. A written
						scope replaces it.
					</p>
					<p className="section-copy">Top cost drivers: {result.drivers.join(' · ')}</p>
					<div className="button-row">
						<Link className="button secondary" to="/pricing">
							See planning bands
						</Link>
						<BookCallButton className="button primary">Book a free call <ArrowUpRight size={18} /></BookCallButton>
					</div>
				</div>
			) : null}
		</div>
	);
}
