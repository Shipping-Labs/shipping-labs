import { DeliveryBento } from '@/components/studio-bento/delivery-bento';
import { studioBentoTiles } from '@/data/studio-bento';
import { showArchivedServiceClustersInUI } from '@/lib/archived-service-clusters';
import '@/components/catalog-experience/catalog-xp.css';

export function StudioBentoSection() {
	const items = showArchivedServiceClustersInUI()
		? studioBentoTiles
		: studioBentoTiles.filter(tile => tile.id !== 'seo');
	return (
		<DeliveryBento
			items={items}
			sectionId="from-start-to-finish"
			titleId="home-studio-bento-title"
			shellClassName="studio-bento-shell--dark studio-bento-shell--home studio-bento-shell--catalog"
			heading={
				<h2 className="cxp-h2">
					What we ship <span className="cxp-delivery-accent">from idea to production</span>
				</h2>
			}
			sceneVariant="home"
		/>
	);
}