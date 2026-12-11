import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BrainCircuit, Boxes, Cloud, PanelsTopLeft } from 'lucide-react';
import { LogoMark } from '@/components/brand';

const features = [
	{
		label: 'AI & data',
		icon: BrainCircuit,
		detail: 'Intelligence wired to real workflows',
		code: '01 / INTELLIGENCE',
		pos: 'tl',
	},
	{
		label: 'Web & mobile',
		icon: PanelsTopLeft,
		detail: 'Experiences your team can ship and support',
		code: '02 / EXPERIENCE',
		pos: 'tr',
	},
	{
		label: 'Custom software',
		icon: Boxes,
		detail: 'Products shaped around how you operate',
		code: '03 / ENGINEERING',
		pos: 'bl',
	},
	{
		label: 'Cloud & automation',
		icon: Cloud,
		detail: 'Systems that stay observable and evolvable',
		code: '04 / INFRASTRUCTURE',
		pos: 'br',
	},
] as const;

const posClass: Record<string, string> = {
	tl: 'callout-tl',
	tr: 'callout-tr',
	bl: 'callout-bl',
	br: 'callout-br',
};

export function HeroSystem() {
	const reduced = useReducedMotion();
	const [index, setIndex] = useState(0);

	useEffect(() => {
		if (reduced) return;
		const id = window.setInterval(() => setIndex(i => (i + 1) % features.length), 3400);
		return () => window.clearInterval(id);
	}, [reduced]);

	const current = features[index];
	const Icon = current.icon;

	return (
		<div className="orbit-system" aria-label="Shipping Labs capabilities preview">
			<div className="orbit-stage">
				<svg className="orbit-svg" viewBox="0 0 500 500" fill="none" aria-hidden>
					<g transform="rotate(-22 250 250)">
						<ellipse cx="250" cy="250" rx="200" ry="82" className="ring ring-1" />
						<circle r="6" className="node node-1" cx={reduced ? 250 : 0} cy={reduced ? 168 : 0}>
							{!reduced && (
								<animateMotion
									dur="9s"
									repeatCount="indefinite"
									path="M 50 250 A 200 82 0 1 1 450 250 A 200 82 0 1 1 50 250"
								/>
							)}
						</circle>
					</g>
					<g transform="rotate(34 250 250)">
						<ellipse cx="250" cy="250" rx="180" ry="70" className="ring ring-2" />
						<circle r="5" className="node node-2" cx={reduced ? 250 : 0} cy={reduced ? 180 : 0}>
							{!reduced && (
								<animateMotion
									dur="7s"
									repeatCount="indefinite"
									keyPoints="1;0"
									keyTimes="0;1"
									calcMode="linear"
									path="M 70 250 A 180 70 0 1 1 430 250 A 180 70 0 1 1 70 250"
								/>
							)}
						</circle>
					</g>
					<g transform="rotate(72 250 250)">
						<ellipse cx="250" cy="250" rx="150" ry="58" className="ring ring-3" />
						<circle r="4" className="node node-3" cx={reduced ? 250 : 0} cy={reduced ? 192 : 0}>
							{!reduced && (
								<animateMotion
									dur="5.5s"
									repeatCount="indefinite"
									path="M 100 250 A 150 58 0 1 1 400 250 A 150 58 0 1 1 100 250"
								/>
							)}
						</circle>
					</g>
				</svg>
				<div className="orbit-core">
					<LogoMark size={62} />
				</div>
				<AnimatePresence mode="wait">
					<motion.div
						key={index}
						className={`orbit-callout ${posClass[current.pos]}`}
						initial={{ opacity: 0, y: 12, scale: 0.94 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: -8, scale: 0.96 }}
						transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
					>
						<span className="callout-code">{current.code}</span>
						<div className="callout-body">
							<Icon size={18} strokeWidth={1.5} />
							<div>
								<strong>{current.label}</strong>
								<p>{current.detail}</p>
							</div>
						</div>
					</motion.div>
				</AnimatePresence>
				<div className="orbit-progress orbit-progress--float" aria-hidden>
					{features.map((f, i) => (
						<span key={f.code} className={i === index ? 'on' : ''} />
					))}
				</div>
			</div>
		</div>
	);
}