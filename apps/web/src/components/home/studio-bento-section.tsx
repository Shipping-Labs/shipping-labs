import { DeliveryBento } from '@/components/studio-bento/delivery-bento';
import { studioBentoTiles, studioBentoTrustLine } from '@/data/studio-bento';
import '@/components/catalog-experience/catalog-xp.css';

export function StudioBentoSection() {
	return (
		<DeliveryBento
			items={studioBentoTiles}
			sectionId="from-start-to-finish"
			titleId="home-studio-bento-title"
			trustLine={studioBentoTrustLine}
			shellClassName="studio-bento-shell--dark studio-bento-shell--home studio-bento-shell--catalog"
			heading={
				<h2 className="cxp-h2">
					We take care of things <span className="cxp-delivery-accent">from start to finish</span>.
				</h2>
			}
			lede="Hover a tile—the illustration shifts to what we deliver; the headline and line below stay put."
			sceneVariant="studio"
		/>
	);
}