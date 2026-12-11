import {
	aiDeliveryBento,
	aiJourneyArt,
	aiJourneySteps,
} from '@/data/catalog/flagships/ai-development';
import { JourneyStorySection } from '@/components/catalog-experience/sections/journey-story-section';

export function JourneyStory() {
	return (
		<JourneyStorySection
			eyebrow="FROM IDEA TO LIVE"
			h2={
				<>
					One ops workflow from first call to <span className="cxp-h2-accent">production</span>.
				</>
			}
			lede="We scope the job, prove it on your data, wire your stack, and go live. Humans stay in control when the decision matters."
			steps={aiJourneySteps}
			deliveryBento={aiDeliveryBento}
			art={aiJourneyArt}
		/>
	);
}