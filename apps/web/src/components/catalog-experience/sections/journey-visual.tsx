import type { ReactNode } from 'react';

type Variant = 'default' | 'hover';

function DiscoveryArt({ variant }: { variant: Variant }) {
	if (variant === 'hover') {
		return (
			<svg viewBox="0 0 400 260" className="cxp-bento-svg" aria-hidden>
				<rect x="48" y="40" width="304" height="180" rx="10" fill="#141b2e" stroke="#f0b42955" />
				<rect x="68" y="62" width="120" height="8" rx="2" fill="#f0b429" />
				<text x="68" y="95" fill="#8b93a8" fontSize="11" fontFamily="system-ui">
					Still open?
				</text>
				<circle cx="92" cy="128" r="22" fill="#f0b42922" stroke="#f0b42988" />
				<text x="82" y="133" fill="#f0b429" fontSize="16">
					?
				</text>
				<rect x="130" y="118" width="180" height="6" rx="2" fill="#4a5568" />
				<rect x="130" y="132" width="140" height="6" rx="2" fill="#3a4460" />
			</svg>
		);
	}
	return (
		<svg viewBox="0 0 400 260" className="cxp-bento-svg" aria-hidden>
			<rect x="48" y="40" width="304" height="180" rx="10" fill="#141b2e" stroke="#5b6cff44" />
			<rect x="68" y="62" width="100" height="8" rx="2" fill="#5b6cff" />
			<rect x="68" y="82" width="220" height="5" rx="2" fill="#4a5568" />
			<rect x="68" y="96" width="180" height="5" rx="2" fill="#3a4460" />
			<rect x="68" y="120" width="96" height="40" rx="6" fill="#5b6cff22" stroke="#5b6cff55" />
			<text x="82" y="145" fill="#aab6ff" fontSize="12" fontFamily="system-ui">
				Metric
			</text>
		</svg>
	);
}

function ProtoArt({ variant }: { variant: Variant }) {
	if (variant === 'hover') {
		return (
			<svg viewBox="0 0 400 260" className="cxp-bento-svg" aria-hidden>
				<rect x="40" y="48" width="200" height="164" rx="8" fill="#12182a" stroke="#22d3ee55" />
				<rect x="56" y="68" width="80" height="6" rx="2" fill="#5b6cff" />
				<rect x="260" y="56" width="110" height="120" rx="8" fill="#0f1420" stroke="#ffffff14" />
				<rect x="274" y="72" width="72" height="5" rx="2" fill="#6ee7b7" />
				<rect x="274" y="88" width="56" height="4" rx="2" fill="#4a5568" />
				<rect x="274" y="100" width="64" height="4" rx="2" fill="#4a5568" />
			</svg>
		);
	}
	return (
		<svg viewBox="0 0 400 260" className="cxp-bento-svg" aria-hidden>
			<rect x="56" y="52" width="240" height="156" rx="8" fill="#5b6cff14" stroke="#5b6cff44" />
			<rect x="76" y="72" width="72" height="7" rx="2" fill="#5b6cff" />
			<rect x="76" y="90" width="140" height="5" rx="2" fill="#4a5568" />
			<path d="M76 130 h120" stroke="#22d3ee" strokeWidth="2" strokeDasharray="6 4" />
			<circle cx="280" cy="180" r="28" fill="#22d3ee18" stroke="#22d3ee66" />
			<path d="M268 180 h24 M280 168 v24" stroke="#22d3ee" strokeWidth="2" />
		</svg>
	);
}

function BuildArt({ variant }: { variant: Variant }) {
	if (variant === 'hover') {
		return (
			<svg viewBox="0 0 400 260" className="cxp-bento-svg" aria-hidden>
				<rect x="44" y="50" width="150" height="150" rx="6" fill="#0a0e14" stroke="#ffffff12" />
				<rect x="60" y="70" width="90" height="4" rx="1" fill="#5b6cff" />
				<rect x="60" y="82" width="110" height="3" rx="1" fill="#3a4460" />
				<rect x="210" y="50" width="150" height="150" rx="6" fill="#141b2e" stroke="#6ee7b755" />
				<text x="228" y="88" fill="#6ee7b7" fontSize="11" fontFamily="system-ui">
					Your repo
				</text>
				<rect x="228" y="100" width="100" height="6" rx="2" fill="#2d9d6a55" />
			</svg>
		);
	}
	return (
		<svg viewBox="0 0 400 260" className="cxp-bento-svg" aria-hidden>
			<rect x="48" y="48" width="304" height="164" rx="8" fill="#ffffff06" stroke="#ffffff12" />
			<rect x="68" y="68" width="100" height="8" rx="2" fill="#5b6cff" />
			<rect x="68" y="88" width="200" height="5" rx="2" fill="#3a4460" />
			<rect x="68" y="102" width="160" height="5" rx="2" fill="#3a4460" />
			<rect x="260" y="64" width="72" height="72" rx="6" fill="#5b6cff22" stroke="#5b6cff55" />
		</svg>
	);
}

function DeployArt({ variant }: { variant: Variant }) {
	if (variant === 'hover') {
		return (
			<svg viewBox="0 0 400 260" className="cxp-bento-svg" aria-hidden>
				<rect x="80" y="70" width="240" height="120" rx="8" fill="#12182a" stroke="#6ee7b744" />
				<path d="M110 130 h180" stroke="#22d3ee" strokeWidth="2" />
				<rect x="200" y="108" width="48" height="44" rx="6" fill="#6ee7b722" stroke="#6ee7b7" />
				<text x="214" y="136" fill="#6ee7b7" fontSize="11" fontFamily="system-ui">
					Go
				</text>
			</svg>
		);
	}
	return (
		<svg viewBox="0 0 400 260" className="cxp-bento-svg" aria-hidden>
			<circle cx="120" cy="130" r="32" fill="#2d9d6a33" stroke="#6ee7b7" strokeWidth="1.5" />
			<path d="M108 130 l10 10 l18 -22" fill="none" stroke="#6ee7b7" strokeWidth="2.5" />
			<path d="M168 130 h140" stroke="#22d3ee" strokeWidth="2" />
			<rect x="280" y="108" width="56" height="44" rx="6" fill="#6ee7b722" stroke="#6ee7b788" />
		</svg>
	);
}

function LaunchArt({ variant }: { variant: Variant }) {
	if (variant === 'hover') {
		return (
			<svg viewBox="0 0 560 260" className="cxp-bento-svg" aria-hidden>
				<rect x="40" y="50" width="200" height="160" rx="8" fill="#12182a" stroke="#ffffff10" />
				<rect x="60" y="72" width="120" height="6" rx="2" fill="#f0b429" />
				{[0, 1, 2, 3].map(i => (
					<rect key={i} x={60 + i * 36} y={100} width="24" height="56" rx="3" fill="#4a5a9a" />
				))}
				<rect x="260" y="50" width="260" height="160" rx="8" fill="#0f1420" stroke="#5b6cff33" />
				<path d="M280 180 L320 120 L360 150 L400 100 L440 130" fill="none" stroke="#22d3ee" strokeWidth="2" />
			</svg>
		);
	}
	return (
		<svg viewBox="0 0 560 260" className="cxp-bento-svg" aria-hidden>
			{[48, 64, 58, 72, 68, 78].map((h, i) => (
				<rect key={i} x={60 + i * 28} y={180 - h} width="18" height={h} rx="3" fill={i === 5 ? '#5b6cff' : '#4a5a9a'} />
			))}
			<rect x="280" y="60" width="220" height="120" rx="8" fill="#141b2e" stroke="#ffffff10" />
			<rect x="300" y="82" width="80" height="6" rx="2" fill="#6ee7b7" />
		</svg>
	);
}

const artByStep: Array<(props: { variant: Variant }) => ReactNode> = [
	DiscoveryArt,
	ProtoArt,
	BuildArt,
	DeployArt,
	LaunchArt,
];

export function JourneyThumb({
	index,
	variant = 'default',
	artSrc,
	imgClassName = 'cxp-bento-img',
}: {
	index: number;
	variant?: Variant;
	artSrc?: string;
	imgClassName?: string;
}) {
	if (artSrc) {
		return <img src={artSrc} alt="" className={imgClassName} />;
	}
	const Art = artByStep[index] ?? DiscoveryArt;
	return <Art variant={variant} />;
}

/** @deprecated */
export function JourneyVisual({ activeIndex }: { activeIndex: number }) {
	return <JourneyThumb index={activeIndex} variant="default" />;
}