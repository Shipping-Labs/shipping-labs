import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
	AlertTriangle,
	Bell,
	CloudOff,
	RefreshCw,
	ServerCrash,
	Store,
	type LucideIcon,
} from 'lucide-react';
import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { BookCallButton } from '@/components/calendly/book-call-button';
import type { ServiceExperienceConfig } from '@/data/catalog/flagships/service-experience-types';

const STALL_ICONS: LucideIcon[] = [Store, CloudOff, Bell, AlertTriangle, RefreshCw];

const STALLS_CTA: Record<string, { h2: string; p: string }> = {
	'mobile-app-development': {
		h2: 'One of these sound like your release?',
		p: 'We’ll map the stall to a first ship slice—store path, offline rules, or ownership—on a free call.',
	},
	'website-development': {
		h2: 'Traffic or leads stalling for the same reason?',
		p: 'Tell us which pattern fits. We’ll outline fixes and what a proper site engagement looks like.',
	},
	'web-application-development': {
		h2: 'Production pain that matches your team?',
		p: 'We scope the riskiest workflow first—permissions, integrations, or ops visibility.',
	},
	'landing-pages': {
		h2: 'Leaking spend on a stall below?',
		p: 'We align page, pixels, and form routing before the next campaign flight.',
	},
	'digital-marketing': {
		h2: 'Pipeline leak sound familiar?',
		p: 'We fix tracking and offer clarity before you scale spend.',
	},
	'seo-services': {
		h2: 'Organic stalled for the same reason?',
		p: 'We start with crawl health and intent pages—not blog volume.',
	},
	'social-media-marketing': {
		h2: 'Social busy but empty?',
		p: 'We simplify channels and replies before scaling creative.',
	},
	'content-marketing': {
		h2: 'Content not shortening deals?',
		p: 'We map topics from sales objections and measure assists.',
	},
	'ui-ux-design': {
		h2: 'Which UI pain matches your team?',
		p: 'We’ll say what to design first—states, flows, or system—on a free call.',
	},
	'product-design-prototyping': {
		h2: 'Building before alignment?',
		p: 'We scope a clickable v1 for tests, demos, or a tighter estimate.',
	},
	'customer-experience-design': {
		h2: 'Journey breaking between teams?',
		p: 'We map stages, name owners, and rank fixes across product and ops.',
	},
	'branding-logo-design': {
		h2: 'Brand drift across product and marketing?',
		p: 'We anchor positioning first, then ship a kit teams actually use.',
	},
};

export function WebMobileStallsSection({
	config,
	ctaLabel = 'Book a free call',
}: {
	config: ServiceExperienceConfig;
	ctaLabel?: string;
}) {
	const reduced = useReducedMotion();
	const problems = config.problems;
	const [activeId, setActiveId] = useState(problems[0]?.id ?? '');
	const active = problems.find(p => p.id === activeId) ?? problems[0];
	const activeIndex = Math.max(0, problems.findIndex(p => p.id === activeId));

	useEffect(() => {
		if (reduced || problems.length < 2) return;
		const t = window.setInterval(() => {
			setActiveId(id => {
				const i = problems.findIndex(p => p.id === id);
				const next = problems[(i + 1) % problems.length];
				return next?.id ?? id;
			});
		}, 4500);
		return () => window.clearInterval(t);
	}, [reduced, problems]);

	if (!active) return null;

	return (
		<>
			<section className="cxp-band-dark cxp-band-full cxp-wm-stalls" id="problems">
				<div className="cxp-wrap">
					<header className="cxp-wm-stalls-head">
						<p className="eyebrow eyebrow--center">
							<span className="status-dot" aria-hidden />
							{config.problemsEyebrow}
						</p>
						<h2 className="cxp-h2">{config.problemsH2}</h2>
						<p className="cxp-lede cxp-lede--on-dark cxp-wm-stalls-lede">
							Select a stall—we show how we typically fix it. The delivery bento below the journey timeline covers
							what we ship end to end.
						</p>
					</header>

					<ul className="cxp-wm-stalls-signs" role="tablist" aria-label="Common stalls">
						{problems.map((p, i) => {
							const Icon = STALL_ICONS[i] ?? ServerCrash;
							const on = activeId === p.id;
							return (
								<li key={p.id}>
									<button
										type="button"
										role="tab"
										aria-selected={on}
										className={on ? 'cxp-wm-stalls-sign is-active' : 'cxp-wm-stalls-sign'}
										onClick={() => setActiveId(p.id)}
									>
										<span className="cxp-wm-stalls-sign-index">{String(i + 1).padStart(2, '0')}</span>
										<span className="cxp-wm-stalls-sign-title">
											<Icon size={18} strokeWidth={1.5} aria-hidden />
											{p.title}
										</span>
									</button>
								</li>
							);
						})}
					</ul>

					<AnimatePresence mode="wait">
						<motion.div
							key={active.id}
							className="cxp-wm-stalls-prescription"
							role="tabpanel"
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: -6 }}
							transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
						>
							<p className="cxp-wm-stalls-prescription-kicker">
								Fix pattern · {String(activeIndex + 1).padStart(2, '0')}
							</p>
							<h3>{active.title}</h3>
							<p>{active.summary}</p>
							<div className="cxp-wm-stalls-prescription-progress" aria-hidden>
								{problems.map((p, i) => (
									<span key={p.id} className={i === activeIndex ? 'on' : ''} />
								))}
							</div>
						</motion.div>
					</AnimatePresence>
				</div>
			</section>

			<WebMobileStallsCta slug={config.slug} ctaLabel={ctaLabel} />
		</>
	);
}

export function WebMobileStallsCta({
	slug,
	ctaLabel = 'Book a free call',
}: {
	slug: string;
	ctaLabel?: string;
}) {
	const copy =
		STALLS_CTA[slug] ?? {
			h2: 'See a stall that matches your project?',
			p: 'We’ll map it to a scoped first release on a free conversation.',
		};

	return (
		<section className="cxp-wm-stalls-cta cxp-band-dark cxp-band-full" aria-labelledby={`${slug}-stalls-cta`}>
			<div className="cxp-wrap cxp-wm-stalls-cta-inner">
				<div className="cxp-wm-stalls-cta-copy">
					<h2 className="cxp-h2" id={`${slug}-stalls-cta`}>
						{copy.h2}
					</h2>
					<p className="cxp-lede cxp-lede--on-dark">{copy.p}</p>
				</div>
				<div className="cxp-wm-stalls-cta-actions">
					<BookCallButton className="button primary">
						{ctaLabel} <ArrowUpRight size={18} />
					</BookCallButton>
					<a className="button secondary" href="#from-idea-to-live">
						See the delivery path <ArrowUpRight size={18} />
					</a>
				</div>
			</div>
		</section>
	);
}