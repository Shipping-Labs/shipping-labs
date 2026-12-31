import { Link } from 'react-router';
import { ArrowUpRight, Check, Minus } from 'lucide-react';
import type { Route } from './+types/products.chatkeep-extension';
import { seo } from '@/lib/seo';
import { socialImage } from '@/data/site';
import { FaqList } from '@/components/catalog/faq-list';
import { ChatkeepWaitlistForm } from '@/components/chatkeep/waitlist-form';
import { CHATKEEP_PATH, chatkeepIsLive, chatkeepLaunch } from '@/components/chatkeep/launch';
import '@/components/chatkeep/chatkeep.css';

const steps = [
	{ title: 'Add it to Chrome', body: 'It only runs on chatgpt.com, claude.ai and gemini.google.com.' },
	{ title: 'Pick a folder', body: 'Your Obsidian vault, a Dropbox folder, or anywhere on your computer.' },
	{ title: 'Chat as usual', body: 'New and updated chats are saved as you go. Search them all from one side panel.' },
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
	{ q: 'Why not use the built-in export?', a: 'ChatGPT and Claude export your whole account as one archive, sent by email. Gemini only offers Google Takeout. ChatKeep keeps a readable copy of every chat up to date, all the time.' },
	{ q: 'Does it work with Obsidian?', a: 'Yes. Point it at a folder inside your vault. Every note has front matter, so tags and Dataview queries work.' },
	{ q: 'Is Gemini fully supported?', a: 'Gemini is in beta. Chats you open are saved. Saving your whole past Gemini history is not supported yet.' },
	{ q: 'What happens when ChatGPT or Claude changes their site?', a: 'ChatKeep checks everything it reads. If a format changes, it stops saving that site and shows a warning until an update arrives. Your saved files are untouched.' },
	{ q: 'How many computers can I use Pro on?', a: 'Up to three. You can move your licence from the side panel.' },
	{ q: 'Firefox, Safari, Edge?', a: 'Chrome first, then Edge. Others if enough people ask.' },
];

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'ChatKeep: Back Up ChatGPT, Claude & Gemini Chats',
			description:
				'A Chrome extension that saves every ChatGPT, Claude and Gemini chat as a Markdown file in your own folder or Obsidian vault. No server, no account.',
			image: socialImage,
			path: CHATKEEP_PATH,
			jsonLd: [
				{
					'@context': 'https://schema.org',
					'@type': 'SoftwareApplication',
					name: 'ChatKeep',
					applicationCategory: 'BrowserApplication',
					operatingSystem: 'Chrome',
					offers: [
						{ '@type': 'Offer', price: '0', priceCurrency: 'USD', name: 'Free' },
						{ '@type': 'Offer', price: '35', priceCurrency: 'USD', name: 'Pro (one-time)' },
					],
				},
			],
		},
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

function FileWindow() {
	return (
		<div className="ck-window" role="img" aria-label="A ChatKeep folder with ChatGPT, Claude and Gemini subfolders. A new chat file has appeared, showing its title, assistant, model, date and the conversation.">
			<div className="ck-window-bar" aria-hidden="true">
				<span className="ck-dots"><i /><i /><i /></span>My Vault / ChatKeep
			</div>
			<div className="ck-window-body" aria-hidden="true">
				<ul className="ck-tree">
					<li className="dir">ChatGPT</li>
					<li>2026-12-02 Pricing email draft.md</li>
					<li>2026-12-19 Regex for invoices.md</li>
					<li className="dir">Claude</li>
					<li>2026-11-28 Trip plan Kyoto.md</li>
					<li className="new open">2026-12-31 Postgres index advice.md</li>
					<li className="dir">Gemini</li>
					<li>2026-12-11 Tax slab summary.md</li>
				</ul>
				<div className="ck-doc">
					<p className="fm">---</p>
					<p><span className="k">title:</span> Postgres index advice</p>
					<p><span className="k">assistant:</span> claude</p>
					<p><span className="k">model:</span> claude-opus</p>
					<p><span className="k">created:</span> 2026-12-31T09:14</p>
					<p className="fm">---</p>
					<p className="gap" />
					<p className="h"># Postgres index advice</p>
					<p className="gap" />
					<p className="who">## You</p>
					<p>My orders query got slow after we passed 2M rows. Should I index created_at?</p>
					<p className="gap" />
					<p className="who">## Claude</p>
					<p>Probably a composite index. Your WHERE filters on customer_id first, so…</p>
				</div>
			</div>
		</div>
	);
}

export default function ChatkeepPage() {
	const live = chatkeepIsLive();

	return (
		<div className="ck-page">
			<section className="ck-hero">
				<div>
					<p className="eyebrow">
						<span className="status-dot" />
						{live ? 'CHROME EXTENSION' : 'CHROME EXTENSION · COMING SPRING 2027'}
					</p>
					<h1>Your AI chats, saved as files you own.</h1>
					<p className="ck-lede">
						ChatKeep saves every ChatGPT, Claude and Gemini conversation as a Markdown file in a folder you choose, like your
						Obsidian vault. It runs on your computer. No server, no account.
					</p>
					{live ? <LiveButtons /> : <ChatkeepWaitlistForm id="join" />}
				</div>
				<FileWindow />
			</section>

			<section className="section catalog-section">
				<div className="section-heading">
					<div>
						<p className="eyebrow">HOW IT WORKS</p>
						<h2>Set it up once, then forget it.</h2>
					</div>
					<p>You keep chatting the way you do now. ChatKeep saves in the background.</p>
				</div>
				<ol className="ck-steps">
					{steps.map(step => (
						<li key={step.title}>
							<strong>{step.title}</strong>
							<p>{step.body}</p>
						</li>
					))}
				</ol>
			</section>

			<section className="section catalog-section">
				<div className="section-heading">
					<div>
						<p className="eyebrow">WHAT YOU GET</p>
						<h2>Everything you’d want from a backup.</h2>
					</div>
				</div>
				<div className="ck-features">
					{features.map(feature => (
						<div key={feature.title}>
							<strong>{feature.title}</strong>
							<p>{feature.body}</p>
						</div>
					))}
				</div>
			</section>

			<section className="section catalog-section">
				<div className="section-heading">
					<div>
						<p className="eyebrow">COMPARED</p>
						<h2>Why not the built-in export?</h2>
					</div>
				</div>
				<div className="ck-table-wrap">
					<table className="ck-table">
						<thead>
							<tr>
								<th scope="col"><span className="sr-only">Feature</span></th>
								<th scope="col">Built-in exports</th>
								<th scope="col">One-click exporters</th>
								<th scope="col">ChatKeep</th>
							</tr>
						</thead>
						<tbody>
							{comparison.map(row => (
								<tr key={row.label}>
									<th scope="row">{row.label}</th>
									<td><Cell value={row.builtIn} /></td>
									<td><Cell value={row.clickers} /></td>
									<td className="ck-us"><Cell value={row.chatkeep} /></td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</section>

			<section className="section catalog-section ck-privacy">
				<div>
					<p className="eyebrow">PRIVACY</p>
					<h2>Your chats never leave your computer.</h2>
					<p>
						In 2025 a “privacy” extension with six million users was caught passing people’s AI chats to a data broker.
						Your chats hold your code, your health questions and your business plans. So ChatKeep has no server to send
						them to.
					</p>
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
				</div>
				<ul>
					{promises.map(item => (
						<li key={item}>
							<Check size={16} className="ck-yes" />
							<span>{item}</span>
						</li>
					))}
				</ul>
			</section>

			<section className="section catalog-section" id="pricing">
				<div className="section-heading">
					<div>
						<p className="eyebrow">PRICING</p>
						<h2>Pay once. No subscription.</h2>
					</div>
				</div>
				<div className="ck-plans">
					<div className="ck-plan">
						<span className="micro-label">FREE</span>
						<p className="ck-price">$0</p>
						<ul>
							<li><Check size={14} /> One assistant of your choice</li>
							<li><Check size={14} /> New chats saved automatically</li>
							<li><Check size={14} /> Any folder, including your vault</li>
							<li><Check size={14} /> Search everything you’ve saved</li>
						</ul>
						{live ? (
							<a className="button secondary" href={chatkeepLaunch.storeUrl} target="_blank" rel="noopener">
								Add to Chrome <ArrowUpRight size={16} />
							</a>
						) : (
							<a className="button secondary" href="#join">Join the waitlist <ArrowUpRight size={16} /></a>
						)}
					</div>
					<div className="ck-plan ck-plan--pro">
						<span className="micro-label">PRO</span>
						<p className="ck-price">$35 <span>once</span></p>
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
							<a className="button primary" href="#join">Join the waitlist <ArrowUpRight size={16} /></a>
						)}
					</div>
				</div>
			</section>

			<FaqList items={faqs} title="ChatKeep questions" />

			<section className="section catalog-section ck-closing">
				<h2>{live ? 'Start keeping your chats today.' : 'Want ChatKeep? Tell us.'}</h2>
				<p>
					{live
						? 'Free for one assistant. $35 once for all three.'
						: 'ChatKeep is built only if enough people want it. Joining the waitlist is the vote.'}
				</p>
				{live ? <LiveButtons /> : <a className="button primary" href="#join">Join the waitlist <ArrowUpRight size={16} /></a>}
				<p className="ck-fine">ChatGPT, Claude and Gemini are trademarks of their owners. ChatKeep is not affiliated with them.</p>
			</section>
		</div>
	);
}
