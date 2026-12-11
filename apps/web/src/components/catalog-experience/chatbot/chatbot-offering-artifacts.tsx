import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Bot, Sparkles } from 'lucide-react';
import { ChatbotArchitectureBlueprint } from '@/components/catalog-experience/chatbot/chatbot-architecture-blueprint';
import { ChatbotGenerativeDemo } from '@/components/catalog-experience/chatbot/chatbot-generative-demo';
import { ChatbotMaintenancePanel } from '@/components/catalog-experience/chatbot/chatbot-maintenance-panel';
import { ChatbotTestingHub } from '@/components/catalog-experience/chatbot/chatbot-testing-hub';

export function OfferingArtifactStage({ id }: { id: string }) {
	return (
		<div className="cxp-offering-artifact-stage" aria-hidden>
			{id === 'consulting' && <ConsultingStage />}
			{id === 'architecture' && <ArchitectureStage />}
			{id === 'customization' && <CustomizationStage />}
			{id === 'generative' && <GenerativeStage />}
			{id === 'testing' && <TestingStage />}
			{id === 'maintenance' && <MaintenanceStage />}
		</div>
	);
}

function ConsultingStage() {
	const reduced = useReducedMotion();
	return (
		<div className="cxp-offering-stage cxp-offering-stage--consult">
			<motion.div
				className="cxp-offering-float-card cxp-offering-float-card--sm"
				animate={reduced ? undefined : { y: [0, -10, 0] }}
				transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
			>
				<Sparkles size={28} strokeWidth={1.4} />
			</motion.div>
			<motion.div
				className="cxp-offering-float-card cxp-offering-float-card--lg"
				animate={reduced ? undefined : { y: [0, -14, 0] }}
				transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
			>
				<span className="cxp-offering-ai-word">
					Ai<sup>✦</sup>
				</span>
			</motion.div>
			<motion.div
				className="cxp-offering-float-card cxp-offering-float-card--sm"
				animate={reduced ? undefined : { y: [0, -8, 0] }}
				transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
			>
				<Bot size={30} strokeWidth={1.4} />
			</motion.div>
		</div>
	);
}

function ArchitectureStage() {
	return (
		<div className="cxp-offering-stage cxp-offering-stage--arch">
			<ChatbotArchitectureBlueprint />
		</div>
	);
}

const VOICE_PROMPT =
	'Hello! Could you help me route this to the right teammate? The message is about a warranty claim on order #4821…';

function CustomizationStage() {
	const reduced = useReducedMotion();
	const words = useMemo(() => VOICE_PROMPT.split(/(\s+)/), []);
	const [highlightIdx, setHighlightIdx] = useState(0);
	const [recording, setRecording] = useState(false);

	useEffect(() => {
		if (reduced) {
			setHighlightIdx(words.length);
			return;
		}
		const wordTimer = setInterval(() => {
			setHighlightIdx(i => (i >= words.length ? 0 : i + 1));
		}, 180);
		return () => clearInterval(wordTimer);
	}, [reduced, words.length]);

	useEffect(() => {
		if (reduced) return;
		const cycle = () => {
			setRecording(true);
			const off = setTimeout(() => setRecording(false), 2400);
			return off;
		};
		let off = cycle();
		const loop = setInterval(() => {
			clearTimeout(off);
			off = cycle();
		}, 5200);
		return () => {
			clearInterval(loop);
			clearTimeout(off);
		};
	}, [reduced]);

	return (
		<div className="cxp-offering-stage cxp-offering-stage--voice">
			<div className="cxp-voice-panel">
				<div className="cxp-voice-panel-head">
					<span className="cxp-voice-panel-kicker">Voice & UI enhancement</span>
					<span className="cxp-voice-panel-status">{recording ? 'Listening…' : 'Standby'}</span>
				</div>
				<p className="cxp-voice-panel-text">
					{words.map((w, i) => (
						<span key={`${i}-${w}`} className={i <= highlightIdx ? 'hl' : ''}>
							{w}
						</span>
					))}
				</p>
				<div className="cxp-voice-panel-foot">
					<div className={`cxp-offering-wave cxp-voice-panel-wave${recording ? ' is-active' : ''}`} aria-hidden>
						{Array.from({ length: 20 }).map((_, i) => (
							<span key={i} style={{ '--i': i } as CSSProperties} />
						))}
					</div>
					<div className={`cxp-offering-mic cxp-voice-panel-mic${recording ? ' is-on' : ''}`} aria-hidden>
						<span className="cxp-offering-mic-ring" />
						<span className="cxp-offering-mic-dot" />
					</div>
				</div>
			</div>
		</div>
	);
}

function GenerativeStage() {
	return (
		<div className="cxp-offering-stage cxp-offering-stage--chat">
			<div className="cxp-offering-chat-frame">
				<ChatbotGenerativeDemo />
			</div>
		</div>
	);
}

function TestingStage() {
	return (
		<div className="cxp-offering-stage cxp-offering-stage--hub">
			<ChatbotTestingHub />
		</div>
	);
}

function MaintenanceStage() {
	return (
		<div className="cxp-offering-stage cxp-offering-stage--maint">
			<ChatbotMaintenancePanel />
		</div>
	);
}