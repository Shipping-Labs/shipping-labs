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
			lede="We pick the job, prove it on a real week of work, connect your tools, and go live. People stay in control when the decision matters."
			steps={aiJourneySteps}
			deliveryBento={aiDeliveryBento}
			art={aiJourneyArt}
		/>
	);
}