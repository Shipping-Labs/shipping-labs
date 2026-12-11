import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen, Bot, Sparkles } from 'lucide-react';
import { ProblemPanelLayout } from '@/components/catalog-experience/sections/mockups/problem-panel-layout';
import {
	productAssistantScenarios,
	type AssistantScenarioId,
	type ConversationBeat,
	type DocSource,
} from '@/data/catalog/flagships/product-assistant-scenarios';

type RenderedMessage =
	| {
			id: string;
			role: 'user';
			text: string;
	  }
	| {
			id: string;
			role: 'bot';
			text: string;
			sources?: DocSource[];
			footnote?: string;
			quickReplies?: string[];
			pickedReply?: string;
	  };

type RunnerStage =
	| 'pause'
	| 'bot-in'
	| 'chips-idle'
	| 'chip-pick'
	| 'user-type'
	| 'user-in'
	| 'bot-think'
	| 'sources'
	| 'hold'
	| 'done';

const MS_PAUSE = 600;
const MS_BOT_IN = 380;
const MS_CHIPS_IDLE = 900;
const MS_CHIP_PICK = 520;
const MS_USER_IN = 280;
const MS_TYPED_CHAR = 38;
const MS_AFTER_TYPE = 220;
const MS_BOT_THINK = 950;
const MS_SOURCES = 650;
const MS_HOLD = 3800;

const scenarioAccents: Record<AssistantScenarioId, string> = {
	onboarding: '#7ee8c7',
	product: '#9ec5ff',
	billing: '#ffb87a',
	'chatbot-knowledge': '#22D3EE',
};

export type ProductAssistantMockupProps = {
	/** Full problem panel + scenario tabs (AI studio). */
	variant?: 'panel' | 'embed';
	scenarioId?: AssistantScenarioId;
	assistantTitle?: string;
	assistantSub?: string;
	composerPlaceholder?: string;
};

function TypingDots({ label }: { label?: string }) {
	return (
		<div className="cxp-chat-typing" aria-hidden>
			{label ? <span className="cxp-chat-typing-label">{label}</span> : null}
			<span className="cxp-chat-dots">
				<span />
				<span />
				<span />
			</span>
		</div>
	);
}

function seedMessages(script: ConversationBeat[], reduced: boolean): RenderedMessage[] {
	if (!reduced) return [];
	const out: RenderedMessage[] = [];
	script.forEach((beat, i) => {
		if (beat.role === 'user') {
			out.push({ id: `u-${i}`, role: 'user', text: beat.text });
		} else {
			out.push({
				id: `b-${i}`,
				role: 'bot',
				text: beat.text,
				sources: beat.sources,
				footnote: beat.footnote,
				quickReplies: beat.quickReplies,
				pickedReply: script[i + 1]?.role === 'user' ? script[i + 1].pickedQuickReply : undefined,
			});
		}
	});
	return out;
}

export function ProductAssistantMockup({
	variant = 'panel',
	scenarioId: lockedScenarioId = 'onboarding',
	assistantTitle,
	assistantSub,
	composerPlaceholder,
}: ProductAssistantMockupProps = {}) {
	const reduced = useReducedMotion();
	const embed = variant === 'embed';
	const [scenarioId, setScenarioId] = useState<AssistantScenarioId>(lockedScenarioId);
	const [beatIndex, setBeatIndex] = useState(0);
	const [stage, setStage] = useState<RunnerStage>(reduced ? 'done' : 'pause');
	const initialScenario =
		productAssistantScenarios.find(s => s.id === lockedScenarioId) ?? productAssistantScenarios[0];
	const [messages, setMessages] = useState<RenderedMessage[]>(() =>
		seedMessages(initialScenario.script, Boolean(reduced)),
	);
	const [pendingChipPick, setPendingChipPick] = useState<string | null>(null);
	const [composerDraft, setComposerDraft] = useState('');
	const chatScrollRef = useRef<HTMLDivElement>(null);

	const scenario = productAssistantScenarios.find(s => s.id === scenarioId) ?? productAssistantScenarios[0];
	const accent = scenarioAccents[scenario.id];
	const script = scenario.script;
	const resetScenario = useCallback(
		(id: AssistantScenarioId) => {
			const sc = productAssistantScenarios.find(s => s.id === id) ?? productAssistantScenarios[0];
			setScenarioId(id);
			setBeatIndex(0);
			setPendingChipPick(null);
			setComposerDraft('');
			setMessages(seedMessages(sc.script, Boolean(reduced)));
			setStage(reduced ? 'done' : 'pause');
		},
		[reduced],
	);

	const pickScenario = (id: AssistantScenarioId) => {
		if (id !== scenarioId) resetScenario(id);
	};

	const appendBot = useCallback((beat: Extract<ConversationBeat, { role: 'bot' }>, id: string, pickedReply?: string) => {
		setMessages(prev => [
			...prev,
			{
				id,
				role: 'bot',
				text: beat.text,
				sources: beat.sources,
				footnote: beat.footnote,
				quickReplies: beat.quickReplies,
				pickedReply,
			},
		]);
	}, []);

	const appendUser = useCallback((text: string, id: string) => {
		setMessages(prev => [...prev, { id, role: 'user', text }]);
	}, []);

	const markLastBotPicked = useCallback((label: string) => {
		setMessages(prev => {
			const copy = [...prev];
			for (let i = copy.length - 1; i >= 0; i--) {
				if (copy[i].role === 'bot') {
					copy[i] = { ...copy[i], pickedReply: label };
					break;
				}
			}
			return copy;
		});
	}, []);

	useEffect(() => {
		if (reduced || stage === 'done') return;

		let t: ReturnType<typeof setTimeout>;
		let cancelled = false;
		const go = (fn: () => void, ms: number) => {
			t = setTimeout(() => {
				if (!cancelled) fn();
			}, ms);
		};

		const advanceBeat = () => {
			const next = beatIndex + 1;
			if (next >= script.length) {
				setStage('hold');
				return;
			}
			setBeatIndex(next);
			setStage('pause');
		};

		if (stage === 'pause') {
			go(() => {
				const beat = script[beatIndex];
				if (!beat) {
					setStage('hold');
					return;
				}
				if (beat.role === 'bot') {
					setStage(beat.fromDocs ? 'bot-think' : 'bot-in');
				} else {
					setStage('user-type');
				}
			}, MS_PAUSE);
		} else if (stage === 'bot-think') {
			go(() => setStage('bot-in'), MS_BOT_THINK);
		} else if (stage === 'bot-in') {
			const beat = script[beatIndex] as Extract<ConversationBeat, { role: 'bot' }>;
			appendBot(beat, `b-${scenarioId}-${beatIndex}`);
			go(() => {
				if (beat.quickReplies?.length) setStage('chips-idle');
				else if (beat.fromDocs && beat.sources?.length) setStage('sources');
				else advanceBeat();
			}, MS_BOT_IN);
		} else if (stage === 'chips-idle') {
			go(() => {
				const next = script[beatIndex + 1];
				const pick =
					next?.role === 'user' && next.pickedQuickReply ? next.pickedQuickReply : null;
				if (pick) {
					setBeatIndex(i => i + 1);
					setPendingChipPick(pick);
					setStage('chip-pick');
				} else advanceBeat();
			}, MS_CHIPS_IDLE);
		} else if (stage === 'chip-pick') {
			const pick = pendingChipPick;
			const beat = script[beatIndex] as Extract<ConversationBeat, { role: 'user' }> | undefined;
			if (pick) markLastBotPicked(pick);
			if (beat?.role === 'user') {
				appendUser(beat.text, `u-${scenarioId}-${beatIndex}`);
			}
			go(() => {
				setPendingChipPick(null);
				setComposerDraft('');
				advanceBeat();
			}, MS_CHIP_PICK);
		} else if (stage === 'user-in') {
			const beat = script[beatIndex] as Extract<ConversationBeat, { role: 'user' }>;
			appendUser(beat.text, `u-${scenarioId}-${beatIndex}`);
			setComposerDraft('');
			go(advanceBeat, MS_USER_IN);
		} else if (stage === 'sources') {
			go(advanceBeat, MS_SOURCES);
		} else if (stage === 'hold') {
			go(() => {
				if (embed) {
					resetScenario(scenarioId);
				} else {
					const idx = productAssistantScenarios.findIndex(s => s.id === scenarioId);
					const nextId = productAssistantScenarios[(idx + 1) % productAssistantScenarios.length].id;
					resetScenario(nextId);
				}
			}, MS_HOLD);
		}

		return () => {
			cancelled = true;
			clearTimeout(t);
		};
	}, [
		stage,
		beatIndex,
		script,
		scenarioId,
		reduced,
		appendBot,
		appendUser,
		markLastBotPicked,
		pendingChipPick,
		resetScenario,
		embed,
	]);

	const isTypingInComposer = stage === 'user-type';
	const showBotThinking = stage === 'bot-think';

	useEffect(() => {
		if (stage !== 'user-type') return;
		const beat = script[beatIndex];
		if (beat?.role !== 'user' || beat.pickedQuickReply) {
			setStage('user-in');
			return;
		}

		const full = beat.text;
		if (reduced) {
			setComposerDraft(full);
			setStage('user-in');
			return;
		}

		setComposerDraft('');
		let index = 0;
		let afterType: ReturnType<typeof setTimeout> | undefined;
		const tick = setInterval(() => {
			index += 1;
			setComposerDraft(full.slice(0, index));
			if (index >= full.length) {
				clearInterval(tick);
				afterType = setTimeout(() => setStage('user-in'), MS_AFTER_TYPE);
			}
		}, MS_TYPED_CHAR);

		return () => {
			clearInterval(tick);
			if (afterType) clearTimeout(afterType);
		};
	}, [stage, beatIndex, script, reduced]);

	useEffect(() => {
		const pane = chatScrollRef.current;
		if (!pane) return;

		const scrollToLatest = () => {
			const top = Math.max(0, pane.scrollHeight - pane.clientHeight);
			if (reduced) pane.scrollTop = top;
			else pane.scrollTo({ top, behavior: 'smooth' });
		};

		const raf = requestAnimationFrame(scrollToLatest);
		const t = setTimeout(scrollToLatest, 120);
		return () => {
			cancelAnimationFrame(raf);
			clearTimeout(t);
		};
	}, [messages, stage, composerDraft, showBotThinking, pendingChipPick, reduced]);

	const statusLabel = useMemo(() => {
		if (stage === 'hold' || stage === 'done') return 'Answered from your docs';
		if (showBotThinking) return 'Searching your knowledge…';
		if (stage === 'chips-idle' || stage === 'chip-pick') return 'Quick replies';
		if (isTypingInComposer) return 'Customer typing…';
		if (stage === 'bot-in' || stage === 'sources') return 'Reply ready';
		return 'Live on your site & app';
	}, [stage, showBotThinking, isTypingInComposer]);

	const lastBotWithChips = [...messages].reverse().find(m => m.role === 'bot' && m.quickReplies?.length);

	const botTitle = assistantTitle ?? 'Your product assistant';
	const botSub = assistantSub ?? scenario.sessionTitle;
	const placeholder =
		composerPlaceholder ?? 'Ask about setup, plans, or billing…';

	const assistantShell = (
		<div
			className={`cxp-demo-surface cxp-demo-assistant${stage === 'hold' || stage === 'done' ? ' is-replied' : ''}${embed ? ' cxp-demo-assistant--embed' : ''}`}
			style={{ '--cxp-tab-accent': accent } as CSSProperties}
		>
			{!embed ? (
				<nav className="cxp-assistant-modes" aria-label="Example conversations">
					{productAssistantScenarios.map(s => {
						const on = s.id === scenarioId;
						return (
							<button
								key={s.id}
								type="button"
								className={on ? 'on' : undefined}
								onClick={() => pickScenario(s.id)}
							>
								<span className="cxp-assistant-mode-label">{s.label}</span>
								<span className="cxp-assistant-mode-hint">{s.tabHint}</span>
							</button>
						);
					})}
				</nav>
			) : null}

			<div className="cxp-chat-shell">
				<header className="cxp-chat-head">
					<div className="cxp-chat-head-main">
						<span className="cxp-chat-bot-avatar" aria-hidden>
							<Bot size={18} strokeWidth={1.5} />
						</span>
						<div>
							<p className="cxp-chat-bot-name">{botTitle}</p>
							<p className="cxp-chat-bot-sub">{botSub}</p>
						</div>
					</div>
						<span
							className={`cxp-chat-head-status${
								showBotThinking ? ' is-busy' : stage === 'hold' || stage === 'done' ? ' is-ok' : ''
							}`}
						>
							{statusLabel}
						</span>
					</header>

					<div className="cxp-chat-thread">
						<div className="cxp-chat-messages" ref={chatScrollRef}>
							<p className="cxp-chat-day">Today</p>
							{messages.map(msg => (
								<div key={msg.id}>
									{msg.role === 'user' ? (
										<motion.div
											className="cxp-chat-row cxp-chat-row--user"
											initial={{ opacity: 0, y: 8 }}
											animate={{ opacity: 1, y: 0 }}
											transition={{ duration: 0.32, ease: 'easeOut' }}
										>
											<div className="cxp-chat-user-meta">
												<span className="cxp-chat-user-avatar">{scenario.userInitials}</span>
												<span className="cxp-chat-user-name">{scenario.userName}</span>
											</div>
											<div className="cxp-chat-bubble cxp-chat-bubble--user">{msg.text}</div>
										</motion.div>
									) : (
										<>
											<motion.div
												className="cxp-chat-row cxp-chat-row--bot"
												initial={{ opacity: 0, y: 8 }}
												animate={{ opacity: 1, y: 0 }}
												transition={{ duration: 0.35, ease: 'easeOut' }}
											>
												<span className="cxp-chat-bot-mini" aria-hidden>
													<Bot size={12} strokeWidth={1.5} />
												</span>
												<div className="cxp-chat-bot-stack">
													<div className="cxp-chat-bubble cxp-chat-bubble--bot">{msg.text}</div>
													{msg.footnote &&
													(messages.indexOf(msg) < messages.length - 1 ||
														stage === 'sources' ||
														stage === 'hold' ||
														stage === 'done') ? (
														<p className="cxp-chat-footnote">{msg.footnote}</p>
													) : null}
												</div>
											</motion.div>
											{msg.quickReplies?.length ? (
												<div className="cxp-chat-quick-replies" aria-hidden>
													{msg.quickReplies.map(reply => {
														const picked = msg.pickedReply === reply;
														const picking =
															(lastBotWithChips?.id === msg.id && stage === 'chip-pick' && pendingChipPick === reply) ||
															picked;
														return (
															<span
																key={reply}
																className={`cxp-chat-chip${picking ? ' is-picked' : ''}${
																	lastBotWithChips?.id === msg.id &&
																	(stage === 'chips-idle' || stage === 'chip-pick' || Boolean(msg.pickedReply))
																		? ' is-visible'
																		: ''
																}`}
															>
																{reply}
															</span>
														);
													})}
												</div>
											) : null}
											{msg.sources?.length &&
											messages.indexOf(msg) === messages.length - 1 &&
											(stage === 'hold' || stage === 'done' || stage === 'sources') ? (
												<motion.div
													className="cxp-chat-sources"
													initial={{ opacity: 0, y: 6 }}
													animate={{ opacity: 1, y: 0 }}
													transition={{ duration: 0.35 }}
												>
													<BookOpen size={12} strokeWidth={1.5} aria-hidden />
													<ul>
														{msg.sources.map(src => (
															<li key={src.label}>
																<strong>{src.label}</strong>
																{src.detail ? <span>{src.detail}</span> : null}
															</li>
														))}
													</ul>
												</motion.div>
											) : null}
										</>
									)}
								</div>
							))}

							{showBotThinking ? (
								<motion.div
									className="cxp-chat-row cxp-chat-row--bot"
									initial={{ opacity: 0 }}
									animate={{ opacity: 1 }}
								>
									<span className="cxp-chat-bot-mini" aria-hidden>
										<Sparkles size={12} />
									</span>
									<TypingDots label="Reading your docs" />
								</motion.div>
							) : null}
						</div>
					</div>

					<div className="cxp-chat-composer" aria-hidden>
						<span
							className={`cxp-chat-composer-field${
								composerDraft ? ' has-text' : ''
							}${isTypingInComposer ? ' is-typing' : ''}`}
						>
							{composerDraft ? (
								<>
									{composerDraft}
									{isTypingInComposer ? <span className="cxp-chat-composer-caret" /> : null}
								</>
							) : (
								placeholder
							)}
						</span>
						<span className={`cxp-chat-send${composerDraft ? ' is-ready' : ''}`}>Send</span>
					</div>
				</div>
			</div>
	);

	if (embed) {
		return <div className="cxp-demo-assistant-embed">{assistantShell}</div>;
	}

	return (
		<ProblemPanelLayout
			summary={
				<>
					A{' '}
					<span className="cxp-problem-hl cxp-problem-hl--accent">chat assistant</span> on your site and
					in your product pulls answers from{' '}
					<span className="cxp-problem-hl">your guides and policies</span>—faster onboarding, fewer
					repeat emails, and sources your team can check.
				</>
			}
		>
			{assistantShell}
		</ProblemPanelLayout>
	);
}