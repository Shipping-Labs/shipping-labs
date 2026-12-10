import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import {
	aiFitQuestions,
	buildAiFitContactMessage,
} from '@/data/catalog/flagships/ai-development';

function scoreFit(answers: Record<string, string>): { title: string; body: string; tone: 'go' | 'prep' | 'wait' } {
	const vals = Object.values(answers);
	if (vals.length < aiFitQuestions.length) {
		return { title: 'Answer all four', body: 'We will give you a straight suggestion — no sales script.', tone: 'prep' };
	}
	const negatives = vals.filter(v => v === 'no' || v === 'unsure' || v === 'limited').length;
	if (negatives >= 3) {
		return {
			title: 'Not yet — and that is useful',
			body: 'Name an owner and get sample data in one place first. A short consulting call can save a build you are not ready to run.',
			tone: 'wait',
		};
	}
	if (negatives >= 1) {
		return {
			title: 'Start small',
			body: 'A focused pilot on real data is likely the right next move — scoped so you can stop without sunk cost.',
			tone: 'prep',
		};
	}
	return {
		title: 'Good fit for a scoped build',
		body: 'You have outcome, data path, and ownership forming. Book a consultation and we will turn it into a written brief.',
		tone: 'go',
	};
}

export function AiFitCheck() {
	const [answers, setAnswers] = useState<Record<string, string>>({});
	const result = useMemo(() => scoreFit(answers), [answers]);
	const complete = Object.keys(answers).length === aiFitQuestions.length;

	const contactTo = useMemo(() => {
		if (!complete) return '/contact';
		const msg = buildAiFitContactMessage(answers, result.title);
		const params = new URLSearchParams({
			build_type: 'AI feature or automation',
			message: msg,
		});
		return `/contact?${params.toString()}`;
	}, [answers, complete, result.title]);

	return (
		<section className="cxp-band-dark cxp-wrap cxp-fit-section" id="is-ai-right">
			<p className="eyebrow">IS AI RIGHT FOR YOU?</p>
			<h2 className="cxp-h2">Four honest questions.</h2>
			<div className="cxp-fit">
				<div className="cxp-fit-questions">
					{aiFitQuestions.map((q, qi) => (
						<div key={q.id} className="cxp-fit-q">
							<p className="cxp-fit-legend">
								<span className="cxp-fit-num">{qi + 1}</span>
								{q.prompt}
							</p>
							<div className="cxp-fit-chips" role="radiogroup" aria-label={q.prompt}>
								{q.options.map(opt => {
									const selected = answers[q.id] === opt.value;
									return (
										<button
											key={opt.value}
											type="button"
											role="radio"
											aria-checked={selected}
											className={selected ? 'on' : undefined}
											onClick={() => setAnswers(a => ({ ...a, [q.id]: opt.value }))}
										>
											{opt.label}
										</button>
									);
								})}
							</div>
						</div>
					))}
				</div>
				<aside className={`cxp-fit-result cxp-fit-result--${result.tone}`} aria-live="polite">
					<p className="eyebrow">Our suggestion</p>
					<h3>{result.title}</h3>
					<p>{result.body}</p>
					<Link className="button primary" to={contactTo}>
						{complete ? 'Book a consultation' : 'Continue on contact form'}{' '}
						<ArrowUpRight size={18} />
					</Link>
				</aside>
			</div>
		</section>
	);
}