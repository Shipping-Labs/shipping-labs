import { useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
	Bell,
	Building2,
	Camera,
	Check,
	Cloud,
	CreditCard,
	FileSignature,
	MessageCircle,
	Package,
	RefreshCw,
	Shield,
	Store,
	User,
	Wifi,
} from 'lucide-react';
import { MobilePhoneMockup } from '@/components/catalog-experience/web-mobile/mobile-phone-mockup';
import {
	FlowStage,
	MobChatViz,
	MobMapRoute,
	MobOfflineQueue,
	MobOrderCard,
	MobPushBanner,
	MobStoreViz,
	MobSystemStatus,
	ServerToAppSync,
} from '@/components/catalog-experience/web-mobile/offering-ui-primitives';
import {
	MobileFlowShell,
	MobProgress,
	useMobileFlowStep,
} from '@/components/catalog-experience/web-mobile/mobile-offering-flow-shell';

const panel = {
	initial: { opacity: 0, y: 12, scale: 0.98 },
	animate: { opacity: 1, y: 0, scale: 1 },
	exit: { opacity: 0, y: -8, scale: 0.98 },
	transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
};

export function MobileOfferingArtifact({ offeringId }: { offeringId: string }) {
	return (
		<AnimatePresence mode="wait">
			<motion.div key={offeringId} className="cxp-wm-artifact" {...panel}>
				{offeringId === 'consumer' && <ConsumerApp />}
				{offeringId === 'field' && <FieldOpsApp />}
				{offeringId === 'b2b' && <B2bPortal />}
				{offeringId === 'legacy-mobile' && <RescueApp />}
				{offeringId === 'companion' && <CompanionApp />}
			</motion.div>
		</AnimatePresence>
	);
}

function PhoneChrome({ children }: { children: ReactNode }) {
	return <MobilePhoneMockup>{children}</MobilePhoneMockup>;
}

const CONSUMER_STEPS = ['Open account', 'Track delivery', 'Live chat', 'Push update', 'Receipt'];

function ConsumerApp() {
	const step = useMobileFlowStep(CONSUMER_STEPS.length, 3200);
	const reduced = useReducedMotion();

	return (
		<PhoneChrome>
			<MobileFlowShell step={step} labels={CONSUMER_STEPS}>
				<FlowStage variant="phone">
					<MobSystemStatus />
					{step === 0 && (
						<>
							<MobAppBar title="My account" icon={<User size={14} />} badge="2" />
							<MobOrderCard eta="Preparing · 2m ago" />
							<div className="cxp-mob-card">
								<Package size={16} aria-hidden />
								<strong>Warranty claim open</strong>
							</div>
							<MobBottomNav active="home" />
						</>
					)}
					{step === 1 && (
						<>
							<MobAppBar title="Shipment" back />
							<MobMapRoute reduced={!!reduced} />
							<MobProgress value={78} />
						</>
					)}
					{step === 2 && (
						<>
							<MobAppBar title="Support" icon={<MessageCircle size={14} />} />
							<MobChatViz />
						</>
					)}
					{step === 3 && (
						<>
							<MobAppBar title="Alerts" icon={<Bell size={14} />} />
							<MobPushBanner title="Claim approved" sub="Replacement ships tomorrow" />
							<div className="cxp-mob-card cxp-mob-card--success">
								<Check size={16} aria-hidden />
								<span>RMA created</span>
							</div>
						</>
					)}
					{step === 4 && (
						<>
							<MobAppBar title="Payment" icon={<CreditCard size={14} />} />
							<div className="cxp-mob-receipt">
								<strong>$0.00 due</strong>
								<div className="cxp-ui-mob-receipt-bar" aria-hidden />
								<div className="cxp-ui-mob-receipt-bar short" aria-hidden />
							</div>
							<span className="cxp-mob-pill cxp-mob-pill--solid">Done</span>
						</>
					)}
				</FlowStage>
			</MobileFlowShell>
		</PhoneChrome>
	);
}

const FIELD_STEPS = ['Offline job', 'Capture photo', 'Checklist', 'Signature', 'Sync online'];

function FieldOpsApp() {
	const step = useMobileFlowStep(FIELD_STEPS.length, 2800);
	const reduced = useReducedMotion();

	return (
		<PhoneChrome>
			<MobileFlowShell step={step} labels={FIELD_STEPS}>
				<FlowStage variant="phone">
					<MobSystemStatus offline={step < 4} />
					{step === 0 && (
						<>
							<div className="cxp-mob-status cxp-mob-status--warn">
								<Wifi size={12} aria-hidden /> Offline
							</div>
							<MobOfflineQueue synced={0} />
						</>
					)}
				{step === 1 && (
					<>
						<MobAppBar title="Capture" icon={<Camera size={14} />} />
						<div className="cxp-mob-camera">
							<motion.div
								className="cxp-mob-camera-flash"
								animate={reduced ? undefined : { opacity: [0, 0.9, 0] }}
								transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 0.8 }}
								aria-hidden
							/>
							<span className="cxp-mob-camera-frame">Panel serial · A-4412</span>
						</div>
						<p className="cxp-mob-foot">Saved locally — uploads when online</p>
					</>
				)}
				{step === 2 && <FieldChecklistStep reduced={!!reduced} />}
				{step === 3 && (
					<>
						<MobAppBar title="Sign-off" icon={<FileSignature size={14} />} />
						<div className="cxp-mob-signature">
							<svg viewBox="0 0 200 60" aria-hidden>
								<motion.path
									d="M 8 42 Q 40 8, 72 38 T 140 28 T 188 44"
									fill="none"
									stroke="var(--cyan)"
									strokeWidth="2.5"
									strokeLinecap="round"
									initial={{ pathLength: 0 }}
									animate={{ pathLength: 1 }}
									transition={{ duration: 1.2, ease: 'easeInOut' }}
								/>
							</svg>
							<span>Customer · on-site 3:48 PM</span>
						</div>
					</>
				)}
				{step === 4 && (
					<>
						<div className="cxp-mob-status cxp-mob-status--ok">
							<Cloud size={12} aria-hidden /> Synced
							<motion.span
								className="cxp-mob-spin"
								animate={reduced ? undefined : { rotate: 360 }}
								transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
							>
								<RefreshCw size={12} />
							</motion.span>
						</div>
						<MobOfflineQueue synced={3} />
						<ServerToAppSync active />
						<div className="cxp-mob-card cxp-mob-card--success">
							<Check size={14} aria-hidden />
							<span>ERP updated</span>
						</div>
					</>
				)}
				</FlowStage>
			</MobileFlowShell>
		</PhoneChrome>
	);
}

const B2B_STEPS = ['Partner login', 'Catalog', 'Cart submit', 'Admin alert', 'Approved'];

function B2bPortal() {
	const step = useMobileFlowStep(B2B_STEPS.length, 3000);
	const reduced = useReducedMotion();

	return (
		<PhoneChrome>
			<MobileFlowShell step={step} labels={B2B_STEPS}>
				{step === 0 && (
					<>
						<MobAppBar title="Partner" icon={<Building2 size={14} />} />
						<div className="cxp-mob-card">
							<strong>Acme Dealer · Tier B</strong>
							<p>Session · SSO verified</p>
						</div>
						<div className="cxp-mob-roles" aria-hidden>
							<span className="on">Partner</span>
							<span>Admin</span>
						</div>
					</>
				)}
				{step === 1 && (
					<>
						<MobAppBar title="Catalog" />
						<ul className="cxp-mob-sku-list">
							{[
								{ sku: 'HX-200', price: '$412' },
								{ sku: 'HX-201', price: '$388' },
								{ sku: 'HX-204', price: '$512' },
							].map((row, i) => (
								<motion.li
									key={row.sku}
									initial={{ opacity: 0, x: 8 }}
									animate={{ opacity: 1, x: 0 }}
									transition={{ delay: i * 0.12 }}
								>
									<span>{row.sku}</span>
									<strong>{row.price}</strong>
								</motion.li>
							))}
						</ul>
						<p className="cxp-mob-foot">12 SKUs visible for your tier</p>
					</>
				)}
				{step === 2 && (
					<>
						<MobAppBar title="Order draft" />
						<div className="cxp-mob-card">
							<strong>4 lines · $4,280</strong>
							<p>Ship-to · warehouse 3</p>
						</div>
						<motion.span
							className="cxp-mob-pill cxp-mob-pill--solid"
							animate={reduced ? undefined : { opacity: [0.7, 1, 0.7] }}
							transition={{ duration: 1.8, repeat: Infinity }}
						>
							Submit for approval
						</motion.span>
					</>
				)}
				{step === 3 && (
					<>
						<MobAppBar title="Admin" icon={<Shield size={14} />} />
						<div className="cxp-mob-card cxp-mob-card--warn">
							<strong>Price override request</strong>
							<p>j.lee · HX-204 · -8%</p>
						</div>
						<div className="cxp-mob-audit">
							<span>Rule: max 5% without VP</span>
							<span>ERP contract v3.2</span>
						</div>
					</>
				)}
				{step === 4 && (
					<>
						<MobAppBar title="Audit log" />
						<div className="cxp-mob-card cxp-mob-card--success">
							<Check size={14} aria-hidden />
							<span>Override approved · logged</span>
						</div>
						<ul className="cxp-mob-timeline">
							<li>Order #9921 released</li>
							<li>Partner notified</li>
						</ul>
					</>
				)}
			</MobileFlowShell>
		</PhoneChrome>
	);
}

const RESCUE_STEPS = ['Crash report', 'Diagnostics', 'Store status', 'Fix build', 'In review'];

function RescueApp() {
	const step = useMobileFlowStep(RESCUE_STEPS.length, 2600);
	const fixes = Math.min(step, 3);

	return (
		<PhoneChrome>
			<MobileFlowShell step={step} labels={RESCUE_STEPS}>
				{step === 0 && (
					<>
						<div className="cxp-mob-crash">
							<strong>App quit unexpectedly</strong>
							<p>Build 4.2.1 · iOS 18.1</p>
						</div>
						<div className="cxp-mob-card">
							<strong>Crash on launch</strong>
							<p>Symbolicated · 12 events / hr</p>
						</div>
					</>
				)}
				{step === 1 && (
					<>
						<MobAppBar title="Rescue audit" icon={<Store size={14} />} />
						<ul className="cxp-mob-checks">
							{['Privacy manifest', 'Crash on launch', 'Signing cert'].map((l, i) => (
								<li key={l} className={i < fixes ? 'done' : ''}>
									<span className="cxp-mob-check" />
									{l}
								</li>
							))}
						</ul>
						<MobProgress value={(fixes / 3) * 100} />
					</>
				)}
				{step === 2 && <MobStoreViz status="reject" />}
				{step === 3 && (
					<>
						<MobAppBar title="Build 4.2.2" />
						<ul className="cxp-mob-timeline">
							<li>Crash fix verified TestFlight</li>
							<li>Privacy manifest updated</li>
							<li>Certs rotated</li>
						</ul>
						<span className="cxp-mob-pill">Upload to App Store</span>
					</>
				)}
				{step === 4 && (
					<>
						<MobStoreViz status="review" />
						<MobProgress value={100} />
					</>
				)}
			</MobileFlowShell>
		</PhoneChrome>
	);
}

const COMPANION_STEPS = ['Web creates batch', 'Push to phone', 'Review items', 'Approve', 'Web updated'];

function CompanionApp() {
	const step = useMobileFlowStep(COMPANION_STEPS.length, 2800);
	const reduced = useReducedMotion();

	return (
		<PhoneChrome>
			<MobileFlowShell step={step} labels={COMPANION_STEPS}>
				{step === 0 && (
					<>
						<div className="cxp-mob-web-ghost" aria-hidden>
							<span className="cxp-mob-web-bar" />
							<span>Portal · batch #318 queued</span>
						</div>
						<p className="cxp-mob-foot">Same account · session linked</p>
					</>
				)}
				{step === 1 && (
					<>
						<MobPushBanner title="3 items need approval" sub="From web portal" />
						<MobBottomNav active="tasks" />
					</>
				)}
				{step === 2 && (
					<>
						<MobAppBar title="Batch #318" />
						<ul className="cxp-mob-sku-list">
							{['Line item A', 'Line item B', 'Line item C'].map((l, i) => (
								<li key={l}>
									<span>{l}</span>
									<motion.span
										className="cxp-mob-check cxp-mob-check--round"
										animate={i < 2 ? { scale: [1, 1.15, 1] } : undefined}
										transition={{ delay: i * 0.2, repeat: Infinity, repeatDelay: 2 }}
									/>
								</li>
							))}
						</ul>
					</>
				)}
				{step === 3 && (
					<>
						<motion.div
							className="cxp-mob-swipe"
							animate={reduced ? undefined : { x: [0, 24, 0] }}
							transition={{ duration: 1.6, repeat: Infinity }}
						>
							<span className="cxp-mob-pill cxp-mob-pill--solid">Swipe to approve</span>
						</motion.div>
						<MobProgress value={100} />
					</>
				)}
				{step === 4 && (
					<>
						<div className="cxp-mob-card cxp-mob-card--success">
							<Check size={16} aria-hidden />
							<span>Approved</span>
						</div>
						<ServerToAppSync active />
					</>
				)}
			</MobileFlowShell>
		</PhoneChrome>
	);
}

function MobAppBar({
	title,
	icon,
	badge,
	back,
}: {
	title: string;
	icon?: ReactNode;
	badge?: string;
	back?: boolean;
}) {
	return (
		<header className="cxp-mob-appbar">
			{back ? <span className="cxp-mob-back" aria-hidden /> : icon}
			<span>{title}</span>
			{badge ? <span className="cxp-mob-badge">{badge}</span> : null}
		</header>
	);
}

function MobBottomNav({ active }: { active: 'home' | 'tasks' }) {
	return (
		<div className="cxp-mob-nav" aria-hidden>
			<span className={active === 'home' ? 'on' : ''}>Home</span>
			<span className={active === 'tasks' ? 'on' : ''}>Tasks</span>
		</div>
	);
}

function FieldChecklistStep({ reduced }: { reduced: boolean }) {
	const [checks, setChecks] = useState(0);
	const labels = ['Site photo', 'Safety checklist', 'Customer signature'];

	useEffect(() => {
		setChecks(0);
		if (reduced) {
			setChecks(labels.length);
			return;
		}
		const timers = labels.map((_, i) =>
			window.setTimeout(() => setChecks(i + 1), 400 + i * 650),
		);
		return () => timers.forEach(t => window.clearTimeout(t));
	}, [reduced, labels.length]);

	return (
		<>
			<MobAppBar title="Checklist" />
			<ul className="cxp-mob-checks">
				{labels.map((l, i) => (
					<motion.li
						key={l}
						className={i < checks ? 'done' : ''}
						animate={i === checks - 1 && !reduced ? { scale: [1, 1.03, 1] } : undefined}
					>
						<span className="cxp-mob-check" />
						{l}
					</motion.li>
				))}
			</ul>
			<MobProgress value={(checks / labels.length) * 100} />
		</>
	);
}