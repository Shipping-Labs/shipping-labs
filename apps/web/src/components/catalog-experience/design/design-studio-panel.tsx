import { useState, type CSSProperties, type ReactNode } from 'react';

export function DesignStudioPanel({ slug, lede }: { slug: string; lede: string }) {
	if (slug === 'ui-ux-design') return <UiStatesStudio lede={lede} />;
	if (slug === 'product-design-prototyping') return <PrototypeStudio lede={lede} />;
	if (slug === 'customer-experience-design') return <JourneyStudio lede={lede} />;
	if (slug === 'branding-logo-design') return <BrandStudio lede={lede} />;
	return null;
}

function UiStatesStudio({ lede }: { lede: string }) {
	const states = [
		{ id: 'default', label: 'Default', copy: 'Primary action visible. Helper text explains the field.' },
		{ id: 'empty', label: 'Empty', copy: 'Zero rows yet—CTA to import or create first record.' },
		{ id: 'loading', label: 'Loading', copy: 'Skeleton table. Actions disabled with aria-busy.' },
		{ id: 'error', label: 'Error', copy: 'Inline error on the field. Retry without losing the form.' },
	];
	const [state, setState] = useState(states[0].id);
	const active = states.find(s => s.id === state) ?? states[0];

	return (
		<StudioChrome lede={lede}>
			<div className="cxp-design-studio-tabs">
				{states.map(s => (
					<button key={s.id} type="button" className={state === s.id ? 'on' : undefined} onClick={() => setState(s.id)}>
						{s.label}
					</button>
				))}
			</div>
			<div className="cxp-design-ui-mock">
				<div className="cxp-design-ui-toolbar">
					<span>Projects</span>
					<button type="button">New project</button>
				</div>
				<div className={`cxp-design-ui-body is-${active.id}`}>
					<p className="cxp-design-ui-state-label">{active.label} state</p>
					<p>{active.copy}</p>
				</div>
			</div>
		</StudioChrome>
	);
}

function PrototypeStudio({ lede }: { lede: string }) {
	const steps = ['Land', 'Sign up', 'Onboard', 'Pay', 'Invite team'];
	const [step, setStep] = useState(0);

	return (
		<StudioChrome lede={lede}>
			<ol className="cxp-design-flow-steps">
				{steps.map((label, i) => (
					<li key={label}>
						<button type="button" className={step === i ? 'on' : undefined} onClick={() => setStep(i)}>
							<span>{String(i + 1).padStart(2, '0')}</span>
							{label}
						</button>
					</li>
				))}
			</ol>
			<div className="cxp-design-flow-screen">
				<p className="cxp-design-flow-kicker">Screen in prototype</p>
				<h4>{steps[step]}</h4>
				<p>Clickable Figma frame with realistic copy—stubbed API calls marked in the spec.</p>
			</div>
		</StudioChrome>
	);
}

function JourneyStudio({ lede }: { lede: string }) {
	const stages = [
		{ name: 'Discover', note: 'Ad / referral lands on pricing' },
		{ name: 'Buy', note: 'Checkout + confirmation email' },
		{ name: 'Onboard', note: 'In-app checklist + support macro' },
		{ name: 'Use', note: 'Core job in product' },
		{ name: 'Renew', note: 'Billing reminder + success call' },
	];
	const [on, setOn] = useState(2);

	return (
		<StudioChrome lede={lede}>
			<div className="cxp-design-journey">
				{stages.map((stage, i) => (
					<button
						key={stage.name}
						type="button"
						className={on === i ? 'on' : undefined}
						onClick={() => setOn(i)}
					>
						<strong>{stage.name}</strong>
						<span>{stage.note}</span>
					</button>
				))}
			</div>
			<div className="cxp-design-journey-detail">
				<p>Backlog slice for <strong>{stages[on].name}</strong></p>
				<ul>
					<li>Copy aligned across email and in-app</li>
					<li>Owner: {on < 2 ? 'Marketing' : on < 4 ? 'Product' : 'Customer success'}</li>
					<li>Metric: time-to-value / CSAT at this stage</li>
				</ul>
			</div>
		</StudioChrome>
	);
}

function BrandStudio({ lede }: { lede: string }) {
	const palettes = [
		{ id: 'product', label: 'Product UI', primary: '#5B6CFF', bg: '#0b0e17' },
		{ id: 'marketing', label: 'Marketing', primary: '#22D3EE', bg: '#05070a' },
		{ id: 'deck', label: 'Sales deck', primary: '#f5f6fa', bg: '#12151f' },
	];
	const [pal, setPal] = useState(palettes[0].id);
	const active = palettes.find(p => p.id === pal) ?? palettes[0];

	return (
		<StudioChrome lede={lede}>
			<div className="cxp-design-studio-tabs">
				{palettes.map(p => (
					<button key={p.id} type="button" className={pal === p.id ? 'on' : undefined} onClick={() => setPal(p.id)}>
						{p.label}
					</button>
				))}
			</div>
			<div
				className="cxp-design-brand-board"
				style={{ '--brand-primary': active.primary, '--brand-bg': active.bg } as CSSProperties}
			>
				<div className="cxp-design-brand-mark" />
				<div className="cxp-design-brand-type">
					<p className="cxp-design-brand-word">Shipping Labs</p>
					<p className="cxp-design-brand-sub">Readable type scale inside software</p>
				</div>
			</div>
		</StudioChrome>
	);
}

function StudioChrome({ lede, children }: { lede: string; children: ReactNode }) {
	return (
		<>
			<p className="cxp-lede cxp-lede--on-dark cxp-design-lede">{lede}</p>
			<div className="cxp-design-studio">{children}</div>
		</>
	);
}