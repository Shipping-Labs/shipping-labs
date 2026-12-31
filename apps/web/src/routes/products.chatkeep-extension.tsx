import { Link } from 'react-router';
import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, CloudOff, FolderOpen, HardDrive, Minus, Search, ShieldCheck } from 'lucide-react';
import type { Route } from './+types/products.chatkeep-extension';
import { seo, siteOriginFrom } from '@/lib/seo';
import { socialImage } from '@/data/site';
import { FaqList } from '@/components/catalog/faq-list';
import { ChatkeepWaitlistForm } from '@/components/chatkeep/waitlist-form';
import { HeroDemo } from '@/components/chatkeep/hero-demo';
import { CHATKEEP_PATH, chatkeepIsLive, chatkeepLaunch } from '@/components/chatkeep/launch';
import '@/components/chatkeep/chatkeep.css';

const steps = [
	{ title: 'Add it to Chrome', body: 'It only runs on chatgpt.com, claude.ai and gemini.google.com. Nowhere else.' },
	{ title: 'Pick a folder', body: 'Your Obsidian vault, a Dropbox folder, or any folder on your computer.' },
	{ title: 'Chat as usual', body: 'Every new or updated chat is saved in the background. Search them all from one side panel.' },
];

const features = [
	{ title: 'Saved automatically', body: 'No button per chat. A chat is saved when you open it and again when a reply finishes.' },
	{ title: 'One Markdown file per chat', body: 'Readable in any text editor, today and in 20 years. Code blocks stay code blocks.' },
	{ title: 'Ready for Obsidian', body: 'Each file starts with title, assistant, model, dates and a link back, so Dataview queries just work.' },
	{ title: 'The branch you actually see', body: 'Edited a message and went down a new path? ChatKeep saves the version on your screen.' },
	{ title: 'Claude artifacts included', body: 'Code and documents Claude makes are saved as fenced blocks inside the chat.' },
	{ title: 'Search across all three', body: 'Find any answer from ChatGPT, Claude or Gemini in one place, even offline.' },
	{ title: 'Only changed chats rewritten', body: 'Your sync tools and vault stay quiet. A file changes only when its chat changes.' },
	{ title: 'Tells you when a site changes', body: 'If a site changes its format, saving stops and you see a red warning. It never writes broken files.' },
];

/** Written for the searches people actually make; each answers the question even without ChatKeep. */
const exportGuides = [
	{
		h: 'Export ChatGPT chats to Markdown',
		built: 'ChatGPT’s own export emails you one zip of HTML and JSON for your whole account.',
		ours: 'ChatKeep writes each ChatGPT conversation to its own .md file, and keeps it updated as you continue the chat.',
	},
	{
		h: 'Back up Claude conversations',
		built: 'Claude’s export sends a single JSON archive, without readable files per chat.',
		ours: 'ChatKeep saves every Claude chat, including artifacts and project folders, as readable Markdown.',
	},
	{
		h: 'Save Gemini chats',
		built: 'Gemini history only leaves through Google Takeout, as a bulk download.',
		ours: 'ChatKeep saves the Gemini chats you open as Markdown files (beta).',
	},
];

const comparison: { label: string; builtIn: boolean | string; clickers: boolean | string; chatkeep: boolean | string }[] = [
	{ label: 'Keeps a copy as you chat', builtIn: false, clickers: false, chatkeep: true },
	{ label: 'One readable file per chat', builtIn: 'One big archive', clickers: true, chatkeep: true },
	{ label: 'Saves into your own folder or vault', builtIn: false, clickers: 'Some', chatkeep: true },
	{ label: 'Search across ChatGPT, Claude and Gemini', builtIn: false, clickers: false, chatkeep: true },
	{ label: 'Works without any account or server', builtIn: true, clickers: 'Varies', chatkeep: true },
	{ label: 'Effort per chat', builtIn: 'Email, then unzip', clickers: 'One click each', chatkeep: 'None' },
];

const promises = [
	'Your chats are only ever written to your own computer.',
	'No account, no login, no cloud sync.',
	'No analytics, tracking or ads inside the extension.',
	'The only outside request is a licence check for Pro. It sends your key, never your chats.',
	'It reads only your own chats, and never clicks or changes anything on the AI sites.',
];

const faqs = [
	{ q: 'What does it cost?', a: 'Free backs up one assistant into any folder you pick. Pro is $35 once, not a subscription: all three assistants plus every chat you have already had.' },
	{ q: 'How do I export all my ChatGPT conversations?', a: 'ChatGPT’s settings offer “Export data”, which emails you a zip of your whole account. ChatKeep instead saves each conversation as its own Markdown file and keeps it up to date, with Pro also saving every past chat.' },
	{ q: 'Why not use the built-in export?', a: 'ChatGPT and Claude export your whole account as one archive, sent by email. Gemini only offers Google Takeout. ChatKeep keeps a readable copy of every chat up to date, all the time.' },
	{ q: 'Does it work with Obsidian?', a: 'Yes. Point it at a folder inside your vault. Every note has front matter, so tags and Dataview queries work.' },
	{ q: 'Is Gemini fully supported?', a: 'Gemini is in beta. Chats you open are saved. Saving your whole past Gemini history is not supported yet.' },
	{ q: 'What happens when ChatGPT or Claude changes their site?', a: 'ChatKeep checks everything it reads. If a format changes, it stops saving that site and shows a warning until an update arrives. Your saved files are untouched.' },
	{ q: 'How many computers can I use Pro on?', a: 'Up to three. You can move your licence from the side panel.' },
	{ q: 'Firefox, Safari, Edge?', a: 'Chrome first, then Edge. Others if enough people ask.' },
];

export function meta({ matches, location }: Route.MetaArgs) {
	const origin = siteOriginFrom(matches);
	const url = `${origin}${CHATKEEP_PATH}`;
	return seo(
		{ matches, location },
		{
			title: 'ChatKeep: Auto-Backup ChatGPT, Claude & Gemini Chats',
			description:
				'Chrome extension that saves every ChatGPT, Claude and Gemini chat as a Markdown file in your own folder or Obsidian vault. Local-only. No account, no server.',
			image: socialImage,
			path: CHATKEEP_PATH,
			jsonLd: [
				{
					'@context': 'https://schema.org',
					'@type': 'SoftwareApplication',
					name: 'ChatKeep',
					url,
					applicationCategory: 'BrowserApplication',
					applicationSubCategory: 'Backup',
					operatingSystem: 'Chrome',
					description: 'Automatically backs up ChatGPT, Claude and Gemini conversations as Markdown files on your own computer.',
					featureList: features.map(f => f.title),
					publisher: { '@type': 'Organization', name: 'Shipping Labs', url: origin || undefined },
					offers: [
						{ '@type': 'Offer', price: '0', priceCurrency: 'USD', name: 'Free' },
						{ '@type': 'Offer', price: '35', priceCurrency: 'USD', name: 'Pro (one-time)' },
					],
				},
				{
					'@context': 'https://schema.org',
					'@type': 'FAQPage',
					mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
				},
				{
					'@context': 'https://schema.org',
					'@type': 'BreadcrumbList',
					itemListElement: [
						{ '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
						{ '@type': 'ListItem', position: 2, name: 'Products', item: `${origin}/products` },
						{ '@type': 'ListItem', position: 3, name: 'ChatKeep', item: url },
					],
				},
			],
		},
	);
}

/** Section entrance: one soft rise, once. Skipped with reduced motion. */
function Rise({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
	const reduced = useReducedMotion();
	return (
		<motion.div
			className={className}
			initial={reduced ? false : { opacity: 0, y: 28 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.2 }}
			transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }}
		>
			{children}
		</motion.div>
	);
}

function Cell({ value }: { value: boolean | string }) {
	if (value === true) return <Check size={16} aria-label="Yes" className="ck-yes" />;
	if (value === false) return <Minus size={16} aria-label="No" className="ck-no" />;
	return <span>{value}</span>;
}

function LiveButtons() {
	return (
		<div className="ck-cta-row">
			<a className="button primary" href={chatkeepLaunch.storeUrl} target="_blank" rel="noopener">
				Add to Chrome, it’s free <ArrowUpRight size={16} />
			</a>
			<a className="button secondary" href="#pricing">
				See Pro <ArrowUpRight size={16} />
			</a>
		</div>
	);
}

/** Files travel from the AI sites into "your computer"; the server box stays empty. */
function LocalOnlyDiagram() {
	const reduced = useReducedMotion();
	return (
		<div className="ck-diagram" aria-hidden="true">
			<div className="ck-node ck-node--sites">
				<span>chatgpt.com</span>
				<span>claude.ai</span>
				<span>gemini.google.com</span>
			</div>
			<div className="ck-lanes">
				<div className="ck-lane ck-lane--ok">
					{!reduced
						? [0, 1, 2].map(i => (
								<motion.i
									key={i}
									initial={{ left: '0%', opacity: 0 }}
									animate={{ left: ['0%', '100%'], opacity: [0, 1, 1, 0] }}
									transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.8, ease: 'linear' }}
								/>
							))
						: null}
				</div>
				<div className="ck-lane ck-lane--blocked">
					<span>
						<CloudOff size={14} />
					</span>
				</div>
			</div>
			<div className="ck-node-col">
				<div className="ck-node ck-node--you">
					<HardDrive size={18} />
					<strong>Your computer</strong>
					<small>ChatKeep/…/*.md</small>
				</div>
				<div className="ck-node ck-node--server">
					<strong>Our servers</strong>
					<small>We don’t have any</small>
				</div>
			</div>
		</div>
	);
}

export default function ChatkeepPage() {
	const live = chatkeepIsLive();
	const reduced = useReducedMotion();

	return (
		<div className="ck-page">
			<nav className="ck-crumbs" aria-label="Breadcrumb">
				<Link to="/">Home</Link>
				<span aria-hidden="true">/</span>
				<Link to="/products">Products</Link>
				<span aria-hidden="true">/</span>
				<span aria-current="page">ChatKeep</span>
			</nav>

			<section className="ck-hero">
				<div className="ck-hero-copy">
					<p className="eyebrow ck-in" style={{ animationDelay: '0ms' }}>
						<span className="status-dot" />
						{live ? 'CHROME EXTENSION' : 'CHROME EXTENSION · COMING SPRING 2027'}
					</p>
					<h1>
						{['Your AI chats,', 'saved as files', 'you own.'].map((line, i) => (
							<span key={line} className="ck-h1-line ck-in" style={{ animationDelay: `${100 + i * 120}ms` }}>
								{line}
							</span>
						))}
					</h1>
					<p className="ck-lede ck-in" style={{ animationDelay: '480ms' }}>
						ChatKeep automatically backs up every ChatGPT, Claude and Gemini conversation as a Markdown file in a folder you
						choose, like your Obsidian vault. It runs on your computer. No server, no account.
					</p>
					<div className="ck-in" style={{ animationDelay: '620ms' }}>
						{live ? <LiveButtons /> : <ChatkeepWaitlistForm id="join" />}
					</div>
				</div>
				<div className="ck-hero-visual ck-in ck-in--tilt" style={{ animationDelay: '250ms' }}>
					<HeroDemo />
				</div>
			</section>

			<section className="section catalog-section">
				<Rise className="section-heading">
					<div>
						<p className="eyebrow">HOW IT WORKS</p>
						<h2>Set it up once, then forget it.</h2>
					</div>
					<p>You keep chatting the way you do now. ChatKeep saves in the background.</p>
				</Rise>
				<ol className="ck-steps">
					{steps.map((step, i) => (
						<motion.li
							key={step.title}
							initial={reduced ? false : { opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.4 }}
							transition={{ duration: 0.6, delay: i * 0.15 }}
						>
							<motion.span
								className="ck-step-line"
								initial={reduced ? false : { scaleX: 0 }}
								whileInView={{ scaleX: 1 }}
								viewport={{ once: true, amount: 0.4 }}
								transition={{ duration: 0.8, delay: 0.2 + i * 0.15, ease: 'easeOut' }}
							/>
							<strong>{step.title}</strong>
							<p>{step.body}</p>
						</motion.li>
					))}
				</ol>
			</section>

			<section className="section catalog-section">
				<Rise className="section-heading">
					<div>
						<p className="eyebrow">WHAT YOU GET</p>
						<h2>Everything you’d want from a chat backup.</h2>
					</div>
				</Rise>
				<div className="ck-features">
					{features.map((feature, i) => (
						<motion.div
							key={feature.title}
							initial={reduced ? false : { opacity: 0, y: 16 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.5 }}
							transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
						>
							<strong>{feature.title}</strong>
							<p>{feature.body}</p>
						</motion.div>
					))}
				</div>
			</section>

			<section className="section catalog-section" id="export">
				<Rise className="section-heading">
					<div>
						<p className="eyebrow">EXPORT GUIDES</p>
						<h2>Export your AI chats, the easy way.</h2>
					</div>
					<p>What each assistant offers on its own, and what ChatKeep does instead.</p>
				</Rise>
				<div className="ck-guides">
					{exportGuides.map((guide, i) => (
						<Rise key={guide.h} delay={i * 0.1} className="ck-guide">
							<h3>{guide.h}</h3>
							<p>
								<span className="ck-tag">Built in</span>
								{guide.built}
							</p>
							<p>
								<span className="ck-tag ck-tag--us">ChatKeep</span>
								{guide.ours}
							</p>
						</Rise>
					))}
				</div>
			</section>

			<section className="section catalog-section">
				<Rise className="section-heading">
					<div>
						<p className="eyebrow">COMPARED</p>
						<h2>Why not the built-in export?</h2>
					</div>
				</Rise>
				<Rise className="ck-table-wrap">
					<table className="ck-table">
						<thead>
							<tr>
								<th scope="col">
									<span className="sr-only">Feature</span>
								</th>
								<th scope="col">Built-in exports</th>
								<th scope="col">One-click exporters</th>
								<th scope="col">ChatKeep</th>
							</tr>
						</thead>
						<tbody>
							{comparison.map(row => (
								<tr key={row.label}>
									<th scope="row">{row.label}</th>
									<td>
										<Cell value={row.builtIn} />
									</td>
									<td>
										<Cell value={row.clickers} />
									</td>
									<td className="ck-us">
										<Cell value={row.chatkeep} />
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</Rise>
			</section>

			<section className="section catalog-section ck-privacy">
				<Rise>
					<p className="eyebrow">PRIVACY</p>
					<h2>Your chats never leave your computer.</h2>
					<p>
						In 2025 a “privacy” extension with six million users was caught passing people’s AI chats to a data broker.
						Your chats hold your code, your health questions and your business plans. So ChatKeep has no server to send
						them to.
					</p>
					<LocalOnlyDiagram />
					<p>
						<Link className="text-link" to={`${CHATKEEP_PATH}/privacy`}>
							Read the privacy policy <ArrowUpRight size={16} />
						</Link>
						{chatkeepLaunch.sourceUrl ? (
							<a className="text-link ck-source" href={chatkeepLaunch.sourceUrl} target="_blank" rel="noopener">
								Read the source code <ArrowUpRight size={16} />
							</a>
						) : null}
					</p>
				</Rise>
				<ul>
					{promises.map((item, i) => (
						<motion.li
							key={item}
							initial={reduced ? false : { opacity: 0, x: 16 }}
							whileInView={{ opacity: 1, x: 0 }}
							viewport={{ once: true, amount: 0.6 }}
							transition={{ duration: 0.5, delay: i * 0.08 }}
						>
							<ShieldCheck size={16} className="ck-yes" />
							<span>{item}</span>
						</motion.li>
					))}
				</ul>
			</section>

			<section className="section catalog-section" id="pricing">
				<Rise className="section-heading">
					<div>
						<p className="eyebrow">PRICING</p>
						<h2>Pay once. No subscription.</h2>
					</div>
				</Rise>
				<div className="ck-plans">
					<Rise className="ck-plan">
						<span className="micro-label">FREE</span>
						<p className="ck-price">$0</p>
						<ul>
							<li><Check size={14} /> One assistant of your choice</li>
							<li><Check size={14} /> New chats saved automatically</li>
							<li><FolderOpen size={14} /> Any folder, including your vault</li>
							<li><Search size={14} /> Search everything you’ve saved</li>
						</ul>
						{live ? (
							<a className="button secondary" href={chatkeepLaunch.storeUrl} target="_blank" rel="noopener">
								Add to Chrome <ArrowUpRight size={16} />
							</a>
						) : (
							<a className="button secondary" href="#join">
								Join the waitlist <ArrowUpRight size={16} />
							</a>
						)}
					</Rise>
					<Rise className="ck-plan ck-plan--pro" delay={0.1}>
						<span className="micro-label">PRO</span>
						<p className="ck-price">
							$35 <span>once</span>
						</p>
						<ul>
							<li><Check size={14} /> ChatGPT, Claude and Gemini</li>
							<li><Check size={14} /> Every chat you’ve already had, saved too</li>
							<li><Check size={14} /> Export everything as JSON</li>
							<li><Check size={14} /> Up to three computers, all future updates</li>
						</ul>
						{live ? (
							<a className="button primary" href={chatkeepLaunch.checkoutUrl} target="_blank" rel="noopener">
								Buy Pro for $35 <ArrowUpRight size={16} />
							</a>
						) : (
							<a className="button primary" href="#join">
								Join the waitlist <ArrowUpRight size={16} />
							</a>
						)}
					</Rise>
				</div>
			</section>

			<FaqList items={faqs} title="ChatKeep questions" />

			<section className="section catalog-section ck-closing">
				<Rise>
					<h2>{live ? 'Start keeping your chats today.' : 'Want ChatKeep? Tell us.'}</h2>
					<p>
						{live
							? 'Free for one assistant. $35 once for all three.'
							: 'ChatKeep is built only if enough people want it. Joining the waitlist is the vote.'}
					</p>
					{live ? (
						<LiveButtons />
					) : (
						<a className="button primary" href="#join">
							Join the waitlist <ArrowUpRight size={16} />
						</a>
					)}
					<p className="ck-fine">ChatGPT, Claude and Gemini are trademarks of their owners. ChatKeep is not affiliated with them.</p>
				</Rise>
			</section>
		</div>
	);
}
