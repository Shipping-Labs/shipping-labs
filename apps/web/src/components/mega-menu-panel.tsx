import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useLayoutEffect, useRef } from 'react';
import { megaMenuIcon } from '@/data/mega-menu-icons';
import type { MegaMenu } from '@/data/mega-menu';

const PANEL_MOTION = {
	initial: { opacity: 0, y: 10, scale: 0.985 },
	animate: {
		opacity: 1,
		y: 0,
		scale: 1,
		transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
	},
	exit: { opacity: 0, y: 6, transition: { duration: 0.14 } },
} as const;

const VIEWPORT_PAD = 20;

const MEGA_ALIGN_END = new Set(['technologies']);

function clampPanelToViewport(anchor: HTMLElement, align: 'center' | 'end') {
	anchor.style.removeProperty('transform');

	const rect = anchor.getBoundingClientRect();
	let shift = 0;

	if (rect.right > window.innerWidth - VIEWPORT_PAD) {
		shift -= rect.right - (window.innerWidth - VIEWPORT_PAD);
	}

	const nextLeft = rect.left + shift;
	if (nextLeft < VIEWPORT_PAD) {
		shift += VIEWPORT_PAD - nextLeft;
	}

	if (shift === 0) {
		return;
	}

	if (align === 'end') {
		anchor.style.transform = `translateX(${shift}px)`;
	} else {
		anchor.style.transform = `translateX(calc(-50% + ${shift}px))`;
	}
}

export function MegaMenuPanel({
	menu,
	label,
	onNavigate,
}: {
	menu: MegaMenu;
	label: string;
	onNavigate: () => void;
}) {
	const anchorRef = useRef<HTMLDivElement>(null);
	const hasAside = Boolean(menu.aside?.length);
	const align: 'center' | 'end' = MEGA_ALIGN_END.has(menu.id) ? 'end' : 'center';

	useLayoutEffect(() => {
		const anchor = anchorRef.current;
		if (!anchor) {
			return;
		}

		const runClamp = () => clampPanelToViewport(anchor, align);

		runClamp();
		window.addEventListener('resize', runClamp);
		return () => window.removeEventListener('resize', runClamp);
	}, [align, menu.id]);

	return (
		<div
			ref={anchorRef}
			className={`mega-panel-anchor mega-panel-anchor--${menu.id}${align === 'end' ? ' mega-panel-anchor--align-end' : ''}${hasAside ? ' mega-panel-anchor--with-aside' : ''}`}
		>
			<motion.div
				className="mega-panel"
				role="region"
				aria-label={`${label} menu`}
				{...PANEL_MOTION}
			>
				<div className="mega-panel-layout">
					{menu.columns.map((columnGroups, columnIndex) => (
						<div key={`col-${columnIndex}`} className="mega-panel-col">
							{columnGroups.map(group => (
								<div key={group.label} className="mega-group">
									{group.hubTo ? (
										<Link className="mega-column-label" to={group.hubTo} onClick={onNavigate}>
											{group.label}
											<ArrowUpRight size={12} aria-hidden />
										</Link>
									) : (
										<span className="mega-column-label mega-column-label--static">{group.label}</span>
									)}
									<ul className="mega-column-links">
										{group.links.map(link => {
											const Icon = megaMenuIcon(link.to);
											return (
												<li key={link.to}>
													<Link to={link.to} onClick={onNavigate}>
														<Icon size={15} strokeWidth={1.75} aria-hidden />
														<span>{link.label}</span>
													</Link>
												</li>
											);
										})}
									</ul>
								</div>
							))}
						</div>
					))}

					{menu.aside ? (
						<aside className="mega-aside" aria-label={`${label} shortcuts`}>
							{menu.aside.map(card => (
								<Link
									key={card.to + card.title}
									className={`mega-aside-card${card.tone === 'cta' ? ' mega-aside-card--cta' : ''}`}
									to={card.to}
									onClick={onNavigate}
								>
									<strong>{card.title}</strong>
									<p>{card.description}</p>
									{card.tone === 'cta' ? <ArrowUpRight size={18} className="mega-aside-arrow" /> : null}
								</Link>
							))}
						</aside>
					) : null}
				</div>
			</motion.div>
		</div>
	);
}

export { PANEL_MOTION };