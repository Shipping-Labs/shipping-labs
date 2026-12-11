import { motion, useReducedMotion } from 'framer-motion';
import type { DesignPageData } from '@/data/catalog/flagships/design-flagship-data';

export function DesignHeroVisual({ variant }: { variant: DesignPageData['heroVisual'] }) {
	const reduced = useReducedMotion();

	return (
		<div className={`cxp-design-hero-visual cxp-design-hero-visual--${variant}`} aria-hidden>
			<div className="cxp-design-hero-frame">
				<div className="cxp-design-hero-frame-bar">
					<span />
					<span />
					<span />
					<motion.span
						className="cxp-design-hero-cursor"
						animate={
							reduced
								? undefined
								: {
										x: [0, 48, 24, 80],
										y: [0, 32, 56, 20],
								  }
						}
						transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
					/>
				</div>
				<div className="cxp-design-hero-frame-canvas">
					{variant === 'ui' ? <UiCanvas reduced={!!reduced} /> : null}
					{variant === 'prototype' ? <ProtoCanvas reduced={!!reduced} /> : null}
					{variant === 'journey' ? <JourneyCanvas reduced={!!reduced} /> : null}
					{variant === 'brand' ? <BrandCanvas reduced={!!reduced} /> : null}
				</div>
			</div>
		</div>
	);
}

function UiCanvas({ reduced }: { reduced: boolean }) {
	return (
		<>
			<aside className="cxp-design-hero-side" />
			<div className="cxp-design-hero-main">
				<motion.div
					className="cxp-design-hero-card"
					animate={reduced ? undefined : { opacity: [0.85, 1, 0.85] }}
					transition={{ duration: 2.2, repeat: Infinity }}
				/>
				<div className="cxp-design-hero-table">
					{[1, 2, 3, 4].map(i => (
						<span key={i} />
					))}
				</div>
			</div>
		</>
	);
}

function ProtoCanvas({ reduced }: { reduced: boolean }) {
	return (
		<div className="cxp-design-hero-proto">
			{['01 Land', '02 Sign up', '03 Pay'].map((s, i) => (
				<motion.span
					key={s}
					className={i === 1 ? 'on' : undefined}
					animate={reduced || i !== 1 ? undefined : { boxShadow: ['0 0 0 0 rgba(91,108,255,0)', '0 0 0 6px rgba(91,108,255,0.25)', '0 0 0 0 rgba(91,108,255,0)'] }}
					transition={{ duration: 2, repeat: Infinity }}
				>
					{s}
				</motion.span>
			))}
		</div>
	);
}

function JourneyCanvas({ reduced }: { reduced: boolean }) {
	const stages = ['Ad', 'Buy', 'Onboard', 'Use'];
	return (
		<div className="cxp-design-hero-journey">
			{stages.map((s, i) => (
				<motion.div
					key={s}
					initial={{ opacity: 0.4 }}
					animate={{ opacity: i === 2 ? 1 : 0.55 }}
					transition={{ duration: reduced ? 0 : 0.4 }}
				>
					{s}
				</motion.div>
			))}
		</div>
	);
}

function BrandCanvas({ reduced }: { reduced: boolean }) {
	return (
		<div className="cxp-design-hero-brand">
			<motion.div
				className="cxp-design-hero-logo"
				animate={reduced ? undefined : { rotate: [0, 2, -2, 0] }}
				transition={{ duration: 4, repeat: Infinity }}
			>
				SL
			</motion.div>
			<div className="cxp-design-hero-brand-bars">
				<span />
				<span />
				<span />
			</div>
		</div>
	);
}