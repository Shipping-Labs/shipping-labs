import { useState } from 'react';
import { aiEditorial } from '@/data/catalog/flagships/ai-development';

export function HireEditorial() {
	const [active, setActive] = useState(aiEditorial[0].id);

	const article = aiEditorial.find(a => a.id === active) ?? aiEditorial[0];

	return (
		<section className="cxp-band-light cxp-band-full" data-cxp-light-band id="before-you-hire">
			<div className="cxp-wrap cxp-editorial">
				<h2 className="cxp-h2 cxp-h2--dark">Before you hire anyone</h2>
				<div className="cxp-editorial-layout">
					<nav className="cxp-editorial-nav" aria-label="Questions">
						{aiEditorial.map(item => (
							<button
								key={item.id}
								type="button"
								className={active === item.id ? 'on' : undefined}
								onClick={() => setActive(item.id)}
							>
								{item.question}
							</button>
						))}
					</nav>
					<article className="cxp-editorial-body">
						<h3>{article.question}</h3>
						{article.paragraphs.map(p => (
							<p key={p.slice(0, 48)}>{p}</p>
						))}
					</article>
				</div>
			</div>
		</section>
	);
}