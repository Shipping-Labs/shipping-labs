import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import {
	GrowthCalendarStrip,
	GrowthCompareTable,
	GrowthCrawlFix,
	GrowthDashboard,
	GrowthDmQueue,
	GrowthEditorialBoard,
	GrowthEmailFlow,
	GrowthFlowPanel,
	GrowthFunnel,
	GrowthKeywordMap,
	GrowthLocalPins,
	GrowthSerp,
	GrowthSocialFeed,
	ServerToAppSync,
	WebAdLpMatch,
} from '@/components/catalog-experience/digital-growth/growth-ui-primitives';

const panel = {
	initial: { opacity: 0, y: 12, scale: 0.98 },
	animate: { opacity: 1, y: 0, scale: 1 },
	exit: { opacity: 0, y: -8, scale: 0.98 },
	transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
};

type Props = { slug: string; offeringId: string };

export function GrowthOfferingArtifact({ slug, offeringId }: Props) {
	return (
		<AnimatePresence mode="wait">
			<motion.div key={`${slug}-${offeringId}`} className="cxp-wm-artifact cxp-wm-artifact--wide" {...panel}>
				{slug === 'digital-marketing' && <DmArtifact id={offeringId} />}
				{slug === 'seo-services' && <SeoArtifact id={offeringId} />}
				{slug === 'social-media-marketing' && <SocialArtifact id={offeringId} />}
				{slug === 'content-marketing' && <ContentArtifact id={offeringId} />}
			</motion.div>
		</AnimatePresence>
	);
}

const DM_STEPS = ['Plan', 'Launch', 'Track', 'Optimize', 'Report'];

function DmArtifact({ id }: { id: string }) {
	if (id === 'paid') {
		return (
			<GrowthFlowPanel url="ads.google.com" steps={DM_STEPS} ms={2600}>
				{s => (
					<>
						{s === 0 && <GrowthDashboard phase={0} />}
						{s === 1 && <WebAdLpMatch phase={2} />}
						{s === 2 && <ServerToAppSync active />}
						{s === 3 && <GrowthDashboard phase={2} />}
						{s === 4 && (
							<div className="cxp-ui-launch cxp-ui-launch--sm">
								<Check size={22} aria-hidden />
								<span>Channel scaled</span>
							</div>
						)}
					</>
				)}
			</GrowthFlowPanel>
		);
	}
	if (id === 'funnel') {
		return (
			<GrowthFlowPanel url="acme.com/offer" steps={['Ad', 'UTM', 'Form', 'Thank you', 'CRM']} ms={2400}>
				{s => (
					<>
						{s <= 2 && <WebAdLpMatch phase={Math.min(s, 3)} />}
						{s === 3 && <GrowthFunnel phase={3} />}
						{s === 4 && <ServerToAppSync active />}
					</>
				)}
			</GrowthFlowPanel>
		);
	}
	if (id === 'analytics') {
		return (
			<GrowthFlowPanel url="analytics.acme.com" steps={['Tags', 'Events', 'CRM', 'QA', 'Live']} ms={2800}>
				{s => (
					<>
						{s <= 2 && <GrowthDashboard phase={Math.min(s, 2)} />}
						{s === 3 && <ServerToAppSync active />}
						{s === 4 && <GrowthDashboard phase={2} />}
					</>
				)}
			</GrowthFlowPanel>
		);
	}
	if (id === 'email') {
		return (
			<GrowthFlowPanel url="crm.acme.com" steps={['Trigger', 'Draft', 'Send', 'Open', 'SQL']} ms={2600}>
				{s => <GrowthEmailFlow phase={Math.min(s, 2)} />}
			</GrowthFlowPanel>
		);
	}
	return (
		<GrowthFlowPanel url="growth.acme.com" steps={['Backlog', 'Ship', 'Test', 'Learn', 'Deck']} ms={3000}>
			{s => (
				<>
					{s < 4 && <GrowthDashboard phase={Math.min(s, 2)} />}
					{s === 4 && (
						<div className="cxp-growth-retainer-deck">
							<span />
							<span />
							<em>Monthly pipeline review</em>
						</div>
					)}
				</>
			)}
		</GrowthFlowPanel>
	);
}

function SeoArtifact({ id }: { id: string }) {
	if (id === 'technical') {
		return (
			<GrowthFlowPanel url="search.google.com" steps={['Crawl', 'Fix 404', 'Canon', 'Sitemap', 'Pass']} ms={2500}>
				{s => <GrowthCrawlFix phase={Math.min(s, 3)} />}
			</GrowthFlowPanel>
		);
	}
	if (id === 'intent') {
		return (
			<GrowthFlowPanel url="docs.acme.com/seo" steps={['Research', 'Map', 'Brief', 'Draft', 'Link']} ms={2800}>
				{s => <GrowthKeywordMap lit={Math.min(s + 1, 3)} />}
			</GrowthFlowPanel>
		);
	}
	if (id === 'onpage') {
		return (
			<GrowthFlowPanel url="acme.com/services" steps={['H1', 'FAQ', 'Proof', 'Schema', 'Ship']} ms={2400}>
				{s => <GrowthSerp phase={Math.min(s, 2)} />}
			</GrowthFlowPanel>
		);
	}
	if (id === 'local') {
		return (
			<GrowthFlowPanel url="acme.com/locations" steps={['Markets', 'GBP', 'Pages', 'Schema', 'Maps']} ms={2700}>
				{s => <GrowthLocalPins lit={Math.min(s, 3)} />}
			</GrowthFlowPanel>
		);
	}
	return (
		<GrowthFlowPanel url="searchconsole.google.com" steps={['Queries', 'Clicks', 'Leads', 'Fix', 'Plan']} ms={2600}>
			{s => <GrowthDashboard phase={Math.min(s, 2)} />}
		</GrowthFlowPanel>
	);
}

function SocialArtifact({ id }: { id: string }) {
	if (id === 'linkedin' || id === 'visual') {
		return (
			<GrowthFlowPanel url="linkedin.com/company" steps={['Hook', 'Draft', 'Approve', 'Post', 'Click']} ms={2800}>
				{s => <GrowthSocialFeed phase={Math.min(s, 2)} />}
			</GrowthFlowPanel>
		);
	}
	if (id === 'calendar') {
		return (
			<GrowthFlowPanel url="notion.so/calendar" steps={['Batch', 'Mon', 'Wed', 'Fri', 'Done']} ms={2400}>
				{s => <GrowthCalendarStrip lit={Math.min(s, 3)} />}
			</GrowthFlowPanel>
		);
	}
	if (id === 'community') {
		return (
			<GrowthFlowPanel url="inbox.acme.com" steps={['DM in', 'Macro', 'Sales', 'Tag', 'Close']} ms={2600}>
				{s => <GrowthDmQueue phase={Math.min(s, 2)} />}
			</GrowthFlowPanel>
		);
	}
	return (
		<GrowthFlowPanel url="meta.com/ads" steps={['Pick post', 'Pixel', 'LP', 'Boost', 'CRM']} ms={2500}>
			{s => (
				<>
					{s <= 1 && <GrowthSocialFeed phase={1} />}
					{s >= 2 && <WebAdLpMatch phase={Math.min(s - 1, 3)} />}
					{s === 4 && <ServerToAppSync active />}
				</>
			)}
		</GrowthFlowPanel>
	);
}

function ContentArtifact({ id }: { id: string }) {
	if (id === 'guides') {
		return (
			<GrowthFlowPanel url="acme.com/guides" steps={['Outline', 'SME', 'Draft', 'Review', 'Live']} ms={2800}>
				{s => <GrowthEditorialBoard phase={Math.min(s, 3)} />}
			</GrowthFlowPanel>
		);
	}
	if (id === 'compare') {
		return (
			<GrowthFlowPanel url="acme.com/compare" steps={['Matrix', 'Pricing', 'Support', 'SEO', 'Ship']} ms={2600}>
				{s => <GrowthCompareTable phase={Math.min(s, 2)} />}
			</GrowthFlowPanel>
		);
	}
	if (id === 'cases') {
		return (
			<GrowthFlowPanel url="acme.com/customers" steps={['Interview', 'Metrics', 'Quote', 'Design', 'Hub']} ms={2700}>
				{s => (
					<div className="cxp-growth-case">
						<strong>+34% faster rollout</strong>
						<span />
						<span />
						<em className={s >= 3 ? 'on' : ''}>Linked from /services</em>
					</div>
				)}
			</GrowthFlowPanel>
		);
	}
	if (id === 'hub') {
		return (
			<GrowthFlowPanel url="acme.com/topics" steps={['Cluster', 'Pillar', 'Links', 'CTA', 'Index']} ms={2500}>
				{s => <GrowthKeywordMap lit={Math.min(s + 1, 3)} />}
			</GrowthFlowPanel>
		);
	}
	return (
		<GrowthFlowPanel url="acme.com/cms" steps={['Audit', 'Owner', 'Due', 'Update', 'Log']} ms={2400}>
			{s => (
				<ul className="cxp-growth-refresh" aria-hidden>
					{['Pricing page', 'Feature grid', 'Comparison'].map((p, i) => (
						<li key={p} className={i < s ? 'done' : ''}>
							{p}
						</li>
					))}
				</ul>
			)}
		</GrowthFlowPanel>
	);
}