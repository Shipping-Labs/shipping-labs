import { AnimatePresence, motion } from 'framer-motion';
import { MobileOfferingArtifact } from '@/components/catalog-experience/web-mobile/mobile-offering-artifacts';
import { WebsiteOfferingArtifact } from '@/components/catalog-experience/web-mobile/website-offering-artifacts';
import { WebAppOfferingArtifact } from '@/components/catalog-experience/web-mobile/webapp-offering-artifacts';
import { LandingOfferingArtifact } from '@/components/catalog-experience/web-mobile/landing-offering-artifacts';

type Props = { slug: string; offeringId: string };

export function WebMobileOfferingArtifact({ slug, offeringId }: Props) {
	return (
		<div className="cxp-offering-artifact-stage cxp-wm-artifact-stage cxp-wm-artifact-stage--bare">
			<AnimatePresence mode="wait">
				<motion.div
					key={`${slug}-${offeringId}`}
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.2 }}
					className="cxp-wm-artifact-stage-inner"
				>
					{slug === 'mobile-app-development' ? (
						<MobileOfferingArtifact offeringId={offeringId} />
					) : slug === 'website-development' ? (
						<WebsiteOfferingArtifact offeringId={offeringId} />
					) : slug === 'web-application-development' ? (
						<WebAppOfferingArtifact offeringId={offeringId} />
					) : slug === 'landing-pages' ? (
						<LandingOfferingArtifact offeringId={offeringId} />
					) : null}
				</motion.div>
			</AnimatePresence>
		</div>
	);
}