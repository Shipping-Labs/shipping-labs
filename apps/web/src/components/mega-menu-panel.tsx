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
											const withHint = Boolean(link.hint);
											return (
												<li key={`${link.to}-${link.label}`}>
													<Link
														to={link.to}
														onClick={onNavigate}
														className={withHint ? 'mega-column-link--hint' : undefined}
													>
														<Icon size={14} strokeWidth={1.75} aria-hidden />
														<span className="mega-column-link-body">
															<span className="mega-column-link-title">{link.label}</span>
															{link.hint ? (
																<span className="mega-column-link-hint">{link.hint}</span>
															) : null}
														</span>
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
							{menu.aside.map(card => {
								const isCta = card.tone === 'cta';
								const blurb = isCta ? card.description : card.description || menu.viewAllHint || '';
								return (
									<Link
										key={card.to + card.title}
										className={`mega-aside-card${isCta ? ' mega-aside-card--cta' : ''}`}
										to={card.to}
										onClick={onNavigate}
									>
										{isCta ? (
											<>
												<span className="mega-aside-card-head">
													<strong>{card.title}</strong>
													<ArrowUpRight size={17} strokeWidth={2} className="mega-aside-arrow" aria-hidden />
												</span>
												{blurb ? <p>{blurb}</p> : null}
											</>
										) : (
											<>
												<strong>{card.title}</strong>
												{blurb ? <p>{blurb}</p> : null}
											</>
										)}
									</Link>
								);
							})}
						</aside>
					) : null}
				</div>
			</motion.div>
		</div>
	);
}

export { PANEL_MOTION };