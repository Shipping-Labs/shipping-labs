import { Link, NavLink, useLocation } from 'react-router';
import { HomeContactLink } from '@/components/home/home-contact-link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Brand } from '@/components/brand';
import { MegaMenuPanel, PANEL_MOTION } from '@/components/mega-menu-panel';
import { megaMenuGroups, megaMenus, primaryNav, mobileNavLinks } from '@/data/mega-menu';
import { useAutoHideHeader } from '@/hooks/use-auto-hide-header';
import { useHeaderCompact } from '@/hooks/use-header-compact';
import { useDisclosure } from '@/hooks/use-disclosure';

export function SiteHeader() {
	const location = useLocation();
	const onHome = location.pathname === '/';
	const menu = useDisclosure({ lockScroll: true });
	const [openMega, setOpenMega] = useState<string | null>(null);
	const [openPricing, setOpenPricing] = useState(false);
	const [mobileSection, setMobileSection] = useState<string | null>(null);
	const headerRef = useRef<HTMLElement>(null);
	const hoverCloseRef = useRef<ReturnType<typeof setTimeout> | null>(null);
	const hoverOpenRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	const closeMenus = useCallback(() => {
		setOpenMega(null);
		setOpenPricing(false);
	}, []);

	const clearHoverTimers = useCallback(() => {
		if (hoverCloseRef.current) {
			clearTimeout(hoverCloseRef.current);
			hoverCloseRef.current = null;
		}
		if (hoverOpenRef.current) {
			clearTimeout(hoverOpenRef.current);
			hoverOpenRef.current = null;
		}
	}, []);

	const scheduleMegaOpen = useCallback((id: string) => {
		clearHoverTimers();
		hoverOpenRef.current = setTimeout(() => {
			setOpenPricing(false);
			setOpenMega(id);
		}, 80);
	}, [clearHoverTimers]);

	const scheduleMegaClose = useCallback(() => {
		clearHoverTimers();
		hoverCloseRef.current = setTimeout(() => {
			setOpenMega(null);
			setOpenPricing(false);
		}, 220);
	}, [clearHoverTimers]);

	useEffect(() => {
		function onDocClick(event: MouseEvent) {
			if (!headerRef.current?.contains(event.target as Node)) {
				closeMenus();
			}
		}

		function onKeyDown(event: KeyboardEvent) {
			if (event.key === 'Escape') {
				closeMenus();
				menu.close();
			}
		}

		document.addEventListener('mousedown', onDocClick);
		document.addEventListener('keydown', onKeyDown);
		return () => {
			document.removeEventListener('mousedown', onDocClick);
			document.removeEventListener('keydown', onKeyDown);
			clearHoverTimers();
		};
	}, [clearHoverTimers, closeMenus, menu]);

	const menuOpen = Boolean(openMega || openPricing);
	const menuBlocked = menuOpen || menu.isOpen;
	const headerAutoHidden = useAutoHideHeader(menuBlocked);
	const headerCompact = useHeaderCompact();

	return (
		<>
			<AnimatePresence>
				{menuOpen ? (
					<motion.button
						type="button"
						className="nav-backdrop"
						aria-label="Close menu"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						transition={{ duration: 0.2 }}
						onClick={closeMenus}
					/>
				) : null}
			</AnimatePresence>

			<header
				className={`site-header${menuOpen ? ' site-header--menu-open' : ''}${
					headerCompact ? ' site-header--compact' : ''
				}${headerAutoHidden ? ' site-header--auto-hidden' : ''}`}
				ref={headerRef}
			>
				<div className="header-inner">
					<Link to="/" aria-label="Shipping Labs home" onClick={() => { menu.close(); closeMenus(); }}>
						<Brand />
					</Link>

					<nav className="desktop-nav" aria-label="Main navigation">
						{primaryNav.map(item => {
							if ('mega' in item && item.mega) {
								const mega = megaMenus.find(m => m.id === item.mega)!;
								const isOpen = openMega === item.mega;

								return (
									<div
										key={item.mega}
										className="nav-mega-wrap"
										onMouseEnter={() => scheduleMegaOpen(item.mega)}
										onMouseLeave={scheduleMegaClose}
									>
										<button
											type="button"
											className={`nav-mega-trigger${isOpen ? ' open' : ''}`}
											aria-expanded={isOpen}
											onClick={() => {
												clearHoverTimers();
												setOpenPricing(false);
												setOpenMega(current => (current === item.mega ? null : item.mega));
											}}
										>
											{item.label}
											<ChevronDown size={14} className="nav-chevron" aria-hidden />
										</button>

										<AnimatePresence>
											{isOpen ? (
												<MegaMenuPanel
													menu={mega}
													label={item.label}
													onNavigate={closeMenus}
												/>
											) : null}
										</AnimatePresence>
									</div>
								);
							}

							if ('dropdown' in item && item.dropdown) {
								return (
									<div
										key={item.to}
										className="nav-mega-wrap"
										onMouseEnter={() => {
											clearHoverTimers();
											setOpenMega(null);
											setOpenPricing(true);
										}}
										onMouseLeave={scheduleMegaClose}
									>
										<button
											type="button"
											className={`nav-mega-trigger${openPricing ? ' open' : ''}`}
											aria-expanded={openPricing}
											onClick={() => {
												clearHoverTimers();
												setOpenMega(null);
												setOpenPricing(v => !v);
											}}
										>
											{item.label}
											<ChevronDown size={14} className="nav-chevron" aria-hidden />
										</button>

										<AnimatePresence>
											{openPricing ? (
												<div className="pricing-drop-anchor">
												<motion.div className="pricing-drop" {...PANEL_MOTION}>
													{item.dropdown.map(link => (
														<Link key={link.to} to={link.to} onClick={closeMenus}>
															{link.label}
															<ArrowUpRight size={14} />
														</Link>
													))}
												</motion.div>
												</div>
											) : null}
										</AnimatePresence>
									</div>
								);
							}

							return (
								<NavLink key={item.to} to={item.to} end onClick={closeMenus}>
									{item.label}
								</NavLink>
							);
						})}
					</nav>

					{onHome ? (
						<HomeContactLink className="header-cta" onClick={closeMenus}>
							Let’s talk <ArrowUpRight size={16} />
						</HomeContactLink>
					) : (
						<Link className="header-cta" to="/contact" onClick={closeMenus}>
							Let’s talk <ArrowUpRight size={16} />
						</Link>
					)}

					<button
						className="menu-button"
						{...menu.triggerProps}
						aria-label={menu.isOpen ? 'Close menu' : 'Open menu'}
					>
						{menu.isOpen ? <X /> : <Menu />}
					</button>
				</div>

				<AnimatePresence>
					{menu.isOpen ? (
						<motion.nav
							className="mobile-nav"
							{...menu.panelProps}
							aria-label="Mobile navigation"
							initial={{ opacity: 0, height: 0 }}
							animate={{ opacity: 1, height: 'auto' }}
							exit={{ opacity: 0, height: 0 }}
							transition={{ duration: 0.22 }}
						>
							{megaMenus.map(section => {
								const expanded = mobileSection === section.id;
								return (
									<div key={section.id} className="mobile-nav-section">
										<button
											type="button"
											className="mobile-nav-section-trigger"
											aria-expanded={expanded}
											onClick={() => setMobileSection(current => (current === section.id ? null : section.id))}
										>
											{section.label}
											<ChevronDown size={16} className={expanded ? 'nav-chevron open' : 'nav-chevron'} />
										</button>
										<AnimatePresence initial={false}>
											{expanded ? (
												<motion.div
													className="mobile-nav-section-panel"
													initial={{ opacity: 0, height: 0 }}
													animate={{ opacity: 1, height: 'auto' }}
													exit={{ opacity: 0, height: 0 }}
													transition={{ duration: 0.2 }}
												>
													<Link className="mobile-nav-hub" to={section.to} onClick={menu.close}>
														All {section.label.toLowerCase()}
													</Link>
													{megaMenuGroups(section).map(group => (
														<div key={group.label} className="mobile-nav-group">
															<span>{group.label}</span>
															{group.links.slice(0, 6).map(link => (
																<Link key={link.to} to={link.to} onClick={menu.close}>
																	{link.label}
																</Link>
															))}
														</div>
													))}
												</motion.div>
											) : null}
										</AnimatePresence>
									</div>
								);
							})}

							<NavLink to="/" end onClick={menu.close}>
								Home
							</NavLink>

							{mobileNavLinks
								.filter(
									item =>
										item.to !== '/'
										&& !megaMenus.some(m => m.to === item.to || m.label === item.label),
								)
								.map(item =>
									onHome && item.to === '/contact' ? (
										<HomeContactLink key={item.to} className="mobile-nav-contact" onClick={menu.close}>
											{item.label}
										</HomeContactLink>
									) : (
										<NavLink key={item.to} to={item.to} end onClick={menu.close}>
											{item.label}
										</NavLink>
									),
								)}
						</motion.nav>
					) : null}
				</AnimatePresence>
			</header>
		</>
	);
}