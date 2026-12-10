import { motion, useReducedMotion } from 'framer-motion';
import { Database, FileCode, KeyRound, ScrollText } from 'lucide-react';

const items = [
	{ icon: FileCode, title: 'Source code', detail: 'Repository in your org' },
	{ icon: KeyRound, title: 'Cloud accounts', detail: 'Keys and roles you control' },
	{ icon: Database, title: 'Models & prompts', detail: 'Documented, exportable' },
	{ icon: ScrollText, title: 'Runbooks', detail: 'How to operate without us' },
];

export function OwnershipHandover() {
	const reduced = useReducedMotion();

	return (
		<section className="cxp-band-dark cxp-wrap" id="what-stays-yours">
			<p className="eyebrow">WHAT STAYS YOURS</p>
			<h2 className="cxp-h2">Handover means you can run it.</h2>
			<p className="cxp-lede cxp-lede--on-dark">Everything below is listed in your scope — not a surprise at the finish line.</p>
			<div className="cxp-handover">
				<div className="cxp-handover-inbox">
					<span>Example · Delivery package</span>
				</div>
				<ul className="cxp-handover-grid">
					{items.map((item, i) => {
						const Icon = item.icon;
						return (
							<motion.li
								key={item.title}
								initial={reduced ? false : { opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true, margin: '-40px' }}
								transition={{ delay: i * 0.08, duration: 0.4 }}
							>
								<Icon size={22} strokeWidth={1.5} aria-hidden />
								<strong>{item.title}</strong>
								<p>{item.detail}</p>
							</motion.li>
						);
					})}
				</ul>
			</div>
		</section>
	);
}