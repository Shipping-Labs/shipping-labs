import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Breadcrumb } from '@/components/catalog/breadcrumb';
import { CatalogOrbitPanel } from '@/components/catalog-experience/catalog-orbit-panel';
import {
	aiBento,
	aiCapabilities,
	aiDevelopmentHero,
	aiFaqs,
	aiFieldNotes,
	aiPairings,
	aiPromises,
	aiScenarios,
	aiStack,
	aiStages,
} from '@/data/catalog/flagships/ai-development';
import '@/components/catalog-experience/catalog-xp.css';

const fade = {
	initial: { opacity: 0, y: 16 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true, margin: '-60px' },
	transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
};

export function AiDevelopmentExperience() {
	const reduced = useReducedMotion();
	const [capIndex, setCapIndex] = useState(0);
	const [scenario, setScenario] = useState(0);
	const cap = aiCapabilities[capIndex];
	const scen = aiScenarios[scenario];

	return (
		<div className="catalog-xp">
			<section className="cxp-hero">
				<div>
					<span className="edge-label">SHIPPING LABS / SERVICES</span>
					<Breadcrumb
						items={[
							{ label: 'Home', to: '/' },
							{ label: 'Services', to: '/services' },
							{ label: 'AI Development' },
						]}
					/>
					<p className="eyebrow">
						<span className="status-dot" />
						{aiDevelopmentHero.eyebrow}
					</p>
					<h1>{aiDevelopmentHero.h1}</h1>
					<p className="cxp-lede">{aiDevelopmentHero.lede}</p>
					<p className="cxp-sub">{aiDevelopmentHero.sub}</p>
					<div className="button-row" style={{ marginTop: 28 }}>
						<Link className="button primary" to="/contact">
							Book a consultation <ArrowUpRight size={18} />
						</Link>
						<a className="button secondary" href="#capabilities">
							See capabilities
						</a>
					</div>
				</div>
				<CatalogOrbitPanel />
			</section>

			<section className="cxp-band-dark cxp-wrap" id="capabilities">
				<motion.div {...fade}>
					<div className="section-heading">
						<div>
							<p className="eyebrow">SHOW, DON&apos;T SLIDESHOW</p>
							<h2>Pick a capability. Watch the same path every production feature takes.</h2>
						</div>
						<p className="cxp-subtle" style={{ color: 'var(--xp-subtle)', maxWidth: '36ch' }}>
							Scripted copy from this page — not a live model — so you can see how we explain trade-offs without
							hand-waving.
						</p>
					</div>
					<div className="cxp-lab">
						<div className="cxp-lab-nav" role="tablist" aria-label="AI capabilities">
							{aiCapabilities.map((item, i) => (
								<button
									key={item.id}
									type="button"
									role="tab"
									aria-selected={i === capIndex}
									onClick={() => setCapIndex(i)}
								>
									{i + 1}. {item.label}
								</button>
							))}
						</div>
						<div className="cxp-lab-main" role="tabpanel">
							<p className="cxp-lab-prompt">{cap.prompt}</p>
							<h3>{cap.label}</h3>
							<p className="cxp-lab-answer">{cap.answer}</p>
						</div>
					</div>
				</motion.div>
			</section>

			<section className="cxp-band-dark cxp-wrap">
				<motion.div {...fade}>
					<div className="section-heading">
						<div>
							<p className="eyebrow">WHAT WE BUILD</p>
							<h2>Four bets we are willing to put code behind.</h2>
						</div>
					</div>
					<div className="cxp-bento">
						{aiBento.map(card => (
							<article key={card.num}>
								<span className="cxp-num">{card.num}</span>
								<h3>{card.title}</h3>
								<p>{card.body}</p>
							</article>
						))}
					</div>
				</motion.div>
			</section>

			<section className="cxp-band-light cxp-wrap">
				<motion.div {...fade}>
					<div className="section-heading">
						<div>
							<p className="eyebrow" style={{ color: '#5c616e' }}>
								HOW ENGAGEMENTS RUN
							</p>
							<h2>Stages you can plan around.</h2>
						</div>
						<p className="cxp-subtle">Reviews at the end of each stage — scope and spend stay legible.</p>
					</div>
					<div className="cxp-rail">
						{aiStages.map((stage, i) => (
							<article key={stage.code} className="cxp-rail-card">
								<p className="micro-label" style={{ color: '#5c616e' }}>
									stage_{String(i + 1).padStart(2, '0')}
								</p>
								<h3 style={{ marginTop: 12, fontSize: 20 }}>{stage.title}</h3>
								<p style={{ marginTop: 10, color: '#5c616e', fontSize: 13, lineHeight: 1.7 }}>{stage.body}</p>
								<code>{stage.next}</code>
							</article>
						))}
					</div>
				</motion.div>
			</section>

			<section className="cxp-band-dark cxp-wrap">
				<motion.div {...fade}>
					<div className="section-heading">
						<div>
							<p className="eyebrow">WHAT YOU CAN EXPECT</p>
							<h2>No ticker-tape stats — just how we work.</h2>
						</div>
					</div>
					<table className="cxp-table">
						<thead>
							<tr>
								<th>Check</th>
								<th>What it means</th>
							</tr>
						</thead>
						<tbody>
							{aiPromises.map(row => (
								<tr key={row.check}>
									<td>{row.check}</td>
									<td style={{ color: 'var(--xp-subtle)' }}>{row.meaning}</td>
								</tr>
							))}
						</tbody>
					</table>
				</motion.div>
			</section>

			<section className="cxp-band-light cxp-wrap" id="depth">
				<motion.div {...fade}>
					<h2 style={{ fontSize: 40, letterSpacing: -1.4 }}>AI development, in depth</h2>
					<nav className="cxp-notes-nav" aria-label="Jump links">
						{aiFieldNotes.map((note, i) => (
							<a key={note.id} href={`#note-${note.id}`}>
								[{i + 1}] {note.title}
							</a>
						))}
					</nav>
					{aiFieldNotes.map((note, i) => (
						<div key={note.id} id={`note-${note.id}`} className="cxp-note-window" style={{ marginBottom: 24 }}>
							<div className="cxp-note-chrome">ai-scope-notes.ipynb · cell [{i + 1}]</div>
							<div className="cxp-note-body">
								<h3 style={{ fontSize: 22 }}>{note.title}</h3>
								{note.body.map(p => (
									<p key={p.slice(0, 40)} style={{ marginTop: 14, lineHeight: 1.8, color: '#3d424d' }}>
										{p}
									</p>
								))}
								<div className="cxp-note-out">{note.prompt}</div>
							</div>
						</div>
					))}
				</motion.div>
			</section>

			<section className="cxp-band-light cxp-wrap">
				<motion.div {...fade} className="cxp-scenario">
					<div>
						<h2 style={{ fontSize: 36, letterSpacing: -1.2 }}>Where it fits</h2>
						<ul style={{ listStyle: 'none', padding: 0, marginTop: 24 }}>
							{aiScenarios.map((item, i) => (
								<li key={item.slug}>
									<button
										type="button"
										onClick={() => setScenario(i)}
										style={{
											display: 'block',
											width: '100%',
											textAlign: 'left',
											padding: '14px 0',
											border: 0,
											borderBottom: '1px solid #c5c8d0',
											background: 'transparent',
											color: i === scenario ? 'var(--xp-ink)' : '#5c616e',
											fontWeight: i === scenario ? 600 : 400,
											cursor: 'pointer',
										}}
									>
										{i + 1}. {item.title}
									</button>
								</li>
							))}
						</ul>
					</div>
					<div className="cxp-terminal">
						<div className="cxp-cmd">$ {scen.cmd}</div>
						<p style={{ marginTop: 16, color: '#c8cdd9' }}>{scen.body}</p>
						<p style={{ marginTop: 12, color: 'var(--cyan)' }}>✓ scenario mapped</p>
					</div>
				</motion.div>
			</section>

			<section className="cxp-band-dark cxp-wrap">
				<motion.div {...fade} className="studio-grid">
					<div>
						<h2 style={{ fontSize: 36, letterSpacing: -1.2 }}>Tools we reach for</h2>
						<p style={{ marginTop: 16, color: 'var(--xp-subtle)', lineHeight: 1.8, maxWidth: '44ch' }}>
							Boring where boring wins. Exotic only when your constraints demand it.
						</p>
					</div>
					<div className="cxp-stack">
						{aiStack.map(tag => (
							<span key={tag}>{tag}</span>
						))}
					</div>
				</motion.div>
			</section>

			<section className="cxp-band-dark cxp-wrap">
				<motion.div {...fade}>
					<div className="section-heading">
						<div>
							<p className="eyebrow">NEXT READS</p>
							<h2>Pair with these services</h2>
						</div>
						<Link className="text-link" to="/services">
							All services <ArrowUpRight size={16} />
						</Link>
					</div>
					<div className="cxp-pairings">
						{aiPairings.map(link => (
							<Link key={link.to} to={link.to}>
								<span className="micro-label">{link.tag}</span>
								<strong style={{ display: 'block', marginTop: 10, fontSize: 18 }}>{link.label}</strong>
							</Link>
						))}
					</div>
				</motion.div>
			</section>

			<section className="cxp-band-light cxp-wrap">
				<motion.div {...fade} className="cxp-faq">
					<div>
						<h2 style={{ fontSize: 36 }}>Questions we hear</h2>
						<p style={{ marginTop: 16, color: '#5c616e', lineHeight: 1.8 }}>
							Something else?{' '}
							<Link to="/contact" className="inline-link">
								Ask directly
							</Link>{' '}
							— a human replies.
						</p>
					</div>
					<div>
						{aiFaqs.map(item => (
							<details key={item.q} open={!reduced ? undefined : false}>
								<summary>{item.q}</summary>
								<p style={{ marginTop: 12, color: '#5c616e', lineHeight: 1.75, fontSize: 14 }}>{item.a}</p>
							</details>
						))}
					</div>
				</motion.div>
			</section>

			<section className="cxp-manifest cxp-band-dark">
				<h2>Ready when your data is — or honest when it isn&apos;t.</h2>
				<p>Book a consultation. We will tell you if AI is the right tool, the right size, or the right quarter.</p>
				<div className="button-row">
					<Link className="button primary" to="/contact">
						Book a consultation <ArrowUpRight size={18} />
					</Link>
					<Link className="button secondary" to="/pricing">
						Planning bands
					</Link>
				</div>
			</section>
		</div>
	);
}