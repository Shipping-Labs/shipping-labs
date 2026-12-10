import { trustPromises } from '@/data/catalog';

export function TrustBar() {
	return (
		<div className="trust-bar" aria-label="Trust promises">
			{trustPromises.map((item, index) => (
				<span key={item}>
					<span className="strip-number">0{index + 1}</span>
					{item}
				</span>
			))}
		</div>
	);
}
