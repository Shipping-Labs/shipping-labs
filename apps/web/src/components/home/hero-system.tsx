import { useReducedMotion } from 'framer-motion';
import { LogoMark } from '@/components/brand';

export function HeroSystem() {
	const reduced = useReducedMotion();

	return (
		<div className="orbit-system" aria-hidden>
			<div className="orbit-stage">
				<svg className="orbit-svg" viewBox="0 0 500 500" fill="none">
					<g transform="rotate(-22 250 250)">
						<ellipse cx="250" cy="250" rx="200" ry="82" className="ring ring-1" />
						<circle r="6" className="node node-1" cx={reduced ? 250 : 0} cy={reduced ? 168 : 0}>
							{!reduced && (
								<animateMotion
									dur="9s"
									repeatCount="indefinite"
									path="M 50 250 A 200 82 0 1 1 450 250 A 200 82 0 1 1 50 250"
								/>
							)}
						</circle>
					</g>
					<g transform="rotate(34 250 250)">
						<ellipse cx="250" cy="250" rx="180" ry="70" className="ring ring-2" />
						<circle r="5" className="node node-2" cx={reduced ? 250 : 0} cy={reduced ? 180 : 0}>
							{!reduced && (
								<animateMotion
									dur="7s"
									repeatCount="indefinite"
									keyPoints="1;0"
									keyTimes="0;1"
									calcMode="linear"
									path="M 70 250 A 180 70 0 1 1 430 250 A 180 70 0 1 1 70 250"
								/>
							)}
						</circle>
					</g>
					<g transform="rotate(72 250 250)">
						<ellipse cx="250" cy="250" rx="150" ry="58" className="ring ring-3" />
						<circle r="4" className="node node-3" cx={reduced ? 250 : 0} cy={reduced ? 192 : 0}>
							{!reduced && (
								<animateMotion
									dur="5.5s"
									repeatCount="indefinite"
									path="M 100 250 A 150 58 0 1 1 400 250 A 150 58 0 1 1 100 250"
								/>
							)}
						</circle>
					</g>
				</svg>
				<div className="orbit-core">
					<LogoMark size={62} />
				</div>
			</div>
		</div>
	);
}