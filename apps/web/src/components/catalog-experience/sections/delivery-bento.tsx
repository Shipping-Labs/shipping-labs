import { DeliveryBento } from '@/components/studio-bento/delivery-bento';
import { aiDeliveryBento } from '@/data/catalog/flagships/ai-development';
import type { StudioBentoItem } from '@/data/studio-bento';

/** Catalog experience bento block (below journey timeline). */
export function CatalogDeliveryBento({ items = aiDeliveryBento }: { items?: StudioBentoItem[] }) {
	return (
		<DeliveryBento
			items={items}
			sectionId="what-we-take-care-of"
			titleId="cxp-delivery-title"
			heading={
				<h2 className="cxp-h2">
					We take care of things <span className="cxp-delivery-accent">from start to finish</span>.
				</h2>
			}
			lede="Hover a tile—the illustration shifts to what we deliver; the headline and line below stay put."
			sceneVariant="ops"
			shellClassName="studio-bento-shell--dark studio-bento-shell--catalog"
		/>
	);
}