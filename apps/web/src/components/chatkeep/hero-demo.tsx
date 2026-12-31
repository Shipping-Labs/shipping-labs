import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, FileText } from 'lucide-react';

type Site = 'ChatGPT' | 'Claude' | 'Gemini';

type Scene = {
	site: Site;
	host: string;
	model: string;
	title: string;
	date: string;
	question: string;
	answer: string;
};

const SCENES: Scene[] = [
	{
		site: 'Claude',
		host: 'claude.ai',
		model: 'claude-opus',
		title: 'Postgres index advice',
		date: '2026-12-31',
		question: 'My orders query got slow after 2M rows. Index created_at?',
		answer: 'Use a composite index on (customer_id, created_at). Your WHERE filters customer first, so…',
	},
	{
		site: 'ChatGPT',
		host: 'chatgpt.com',
		model: 'gpt-5',
		title: 'Price rise email',
		date: '2027-01-02',
		question: 'Write a kind email telling clients our price goes up 10%.',
		answer: 'Subject: A small update to our pricing. Hi Priya, thank you for a great year together…',
	},
	{
		site: 'Gemini',
		host: 'gemini.google.com',
		model: 'gemini-pro',
		title: 'Kyoto in 3 days',
		date: '2027-01-04',
		question: 'Plan 3 slow days in Kyoto for April, no tour buses.',
		answer: 'Day 1: Philosopher’s Path at 7am before the crowds, then tofu lunch in Nanzen-ji…',
	},
];

const INITIAL_TREE: Record<Site, string[]> = {
	ChatGPT: ['2026-12-19 Regex for invoices.md'],
	Claude: ['2026-11-28 Trip budget sheet.md'],
	Gemini: ['2026-12-11 Tax slab summary.md'],
};

const SITES: Site[] = ['ChatGPT', 'Claude', 'Gemini'];

/** Phases of one scene: the user asks, the reply streams, ChatKeep saves the file. */
type Phase = 'ask' | 'stream' | 'saved';

/**
 * The hero's moving part: a chat happens on the left, and the same chat lands as a
 * Markdown file in the vault on the right. Loops through the three assistants.
 * With reduced motion it shows one finished scene and stays still.
 */
export function HeroDemo() {
	const reduced = useReducedMotion();
	const [sceneIndex, setSceneIndex] = useState(0);
	const [phase, setPhase] = useState<Phase>(reduced ? 'saved' : 'ask');
	const [typed, setTyped] = useState(reduced ? SCENES[0].answer.length : 0);
	const [tree, setTree] = useState(() =>
		reduced ? { ...INITIAL_TREE, Claude: [`${SCENES[0].date} ${SCENES[0].title}.md`, ...INITIAL_TREE.Claude] } : INITIAL_TREE,
	);
	const [saved, setSaved] = useState(reduced ? 1284 : 1283);
	const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
	const scene = SCENES[sceneIndex];

	useEffect(() => {
		if (reduced) return;
		const later = (ms: number, fn: () => void) => timers.current.push(setTimeout(fn, ms));

		setPhase('ask');
		setTyped(0);
		later(900, () => setPhase('stream'));

		let chars = 0;
		const streamStart = 900;
		const step = 28;
		const total = scene.answer.length;
		for (let i = 1; i <= total; i += 2) {
			later(streamStart + (i / 2) * step, () => {
				chars = Math.min(total, i + 1);
				setTyped(chars);
			});
		}
		const streamEnd = streamStart + (total / 2) * step + 250;
		later(streamEnd, () => {
			setPhase('saved');
			setSaved(n => n + 1);
			setTree(prev => {
				const name = `${scene.date} ${scene.title}.md`;
				if (prev[scene.site].includes(name)) return prev;
				return { ...prev, [scene.site]: [name, ...prev[scene.site]].slice(0, 2) };
			});
		});
		later(streamEnd + 2600, () => setSceneIndex(i => (i + 1) % SCENES.length));

		return () => {
			timers.current.forEach(clearTimeout);
			timers.current = [];
		};
	}, [sceneIndex, reduced, scene]);

	const newFile = `${scene.date} ${scene.title}.md`;
	const docLines = [
		{ cls: 'fm', text: '---' },
		{ cls: '', key: 'title', text: scene.title },
		{ cls: '', key: 'assistant', text: scene.site.toLowerCase() },
		{ cls: '', key: 'model', text: scene.model },
		{ cls: '', key: 'created', text: `${scene.date}T09:14` },
		{ cls: 'fm', text: '---' },
		{ cls: 'h', text: `# ${scene.title}` },
		{ cls: 'who', text: '## You' },
		{ cls: '', text: scene.question },
		{ cls: 'who', text: `## ${scene.site}` },
		{ cls: '', text: scene.answer },
	];

	return (
		<div className="ck-demo" aria-hidden="true">
			{/* the chat, as it happens in the browser */}
			<div className="ck-chat">
				<div className="ck-chat-bar">
					{SITES.map(site => (
						<span key={site} className={site === scene.site ? 'on' : ''}>
							{site}
						</span>
					))}
					<span className="ck-url">{scene.host}</span>
				</div>
				<AnimatePresence mode="wait">
					<motion.div
						key={scene.site}
						className="ck-chat-body"
						initial={reduced ? false : { opacity: 0, y: 8 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -8 }}
						transition={{ duration: 0.3 }}
					>
						<p className="ck-bubble you">{scene.question}</p>
						{phase !== 'ask' ? (
							<p className="ck-bubble ai">
								{scene.answer.slice(0, typed)}
								{phase === 'stream' ? <i className="ck-caret" /> : null}
							</p>
						) : (
							<p className="ck-bubble ai ck-thinking">
								<i />
								<i />
								<i />
							</p>
						)}
					</motion.div>
				</AnimatePresence>
				<AnimatePresence>
					{phase === 'saved' ? (
						<motion.div
							className="ck-toast"
							initial={reduced ? false : { opacity: 0, y: 10, scale: 0.96 }}
							animate={{ opacity: 1, y: 0, scale: 1 }}
							exit={{ opacity: 0, y: 6 }}
							transition={{ type: 'spring', stiffness: 380, damping: 26 }}
						>
							<Check size={14} /> Saved to ChatKeep/{scene.site}
						</motion.div>
					) : null}
				</AnimatePresence>
			</div>

			{/* the vault, where the file lands */}
			<div className="ck-window">
				<div className="ck-window-bar">
					<span className="ck-dots">
						<i />
						<i />
						<i />
					</span>
					My Vault / ChatKeep
					<span className="ck-count">
						<motion.span key={saved} initial={reduced ? false : { y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
							{saved.toLocaleString('en-US')}
						</motion.span>{' '}
						chats saved
					</span>
				</div>
				<div className="ck-window-body">
					<ul className="ck-tree">
						{SITES.map(site => (
							<li key={site}>
								<span className={`dir${site === scene.site ? ' active' : ''}`}>{site}</span>
								<ul>
									<AnimatePresence initial={false}>
										{tree[site].map(file => (
											<motion.li
												key={file}
												layout
												initial={{ opacity: 0, x: -10, backgroundColor: 'rgba(91,108,255,0.5)' }}
												animate={{
													opacity: 1,
													x: 0,
													backgroundColor: file === newFile && phase === 'saved' ? 'rgba(91,108,255,0.18)' : 'rgba(91,108,255,0)',
												}}
												exit={{ opacity: 0, height: 0 }}
												transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
												className={file === newFile && phase === 'saved' ? 'open' : ''}
											>
												<FileText size={11} /> {file}
											</motion.li>
										))}
									</AnimatePresence>
								</ul>
							</li>
						))}
					</ul>
					<div className="ck-doc">
						<AnimatePresence mode="wait">
							{phase === 'saved' ? (
								<motion.div key={scene.title} initial="hidden" animate="show" exit={{ opacity: 0 }} variants={{ show: { transition: { staggerChildren: reduced ? 0 : 0.06 } } }}>
									{docLines.map((line, i) => (
										<motion.p
											key={i}
											className={line.cls}
											variants={{ hidden: reduced ? { opacity: 1 } : { opacity: 0, x: -6 }, show: { opacity: 1, x: 0 } }}
										>
											{line.key ? <span className="k">{line.key}: </span> : null}
											{line.text}
										</motion.p>
									))}
								</motion.div>
							) : (
								<motion.p key="wait" className="ck-doc-wait" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
									Waiting for the reply to finish…
								</motion.p>
							)}
						</AnimatePresence>
					</div>
				</div>
			</div>
		</div>
	);
}
