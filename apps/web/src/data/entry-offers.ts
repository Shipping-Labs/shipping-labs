/**
 * Fixed-price ways to start (Start here page + pricing).
 * Prices: `usd` for international visitors, `inr` for India (see lib/visitor-currency).
 */
export type EntryOffer = {
	id: 'check' | 'audit' | 'workflow';
	step: string;
	title: string;
	usd: string;
	inr: string;
	timing: string;
	body: string;
	includes: string[];
	cta: 'book' | 'quote';
};

export const entryOffers: EntryOffer[] = [
	{
		id: 'check',
		step: '01',
		title: 'Free automation check',
		usd: 'Free',
		inr: 'Free',
		timing: '20-minute call',
		body: 'Tell us the task that eats your week. We will tell you whether it can run by itself and roughly what it would save.',
		includes: ['A straight answer on build vs buy', 'Hours-saved estimate', 'A one-page note after the call'],
		cta: 'book',
	},
	{
		id: 'audit',
		step: '02',
		title: 'Automation audit',
		usd: 'from $300',
		inr: 'from ₹20,000',
		timing: 'About 1 week',
		body: 'We map your repetitive work, rank it by hours saved, and give a fixed price for each piece. Fully credited if you go ahead.',
		includes: ['3–5 processes mapped', 'Ranked by time and cost saved', 'Fixed prices for each build'],
		cta: 'quote',
	},
	{
		id: 'workflow',
		step: '03',
		title: 'One workflow, live in about two weeks',
		usd: 'from $2,000',
		inr: 'from ₹1,25,000',
		timing: 'About 2 weeks',
		body: 'Lead follow-up, invoice entry, inbox sorting or weekly reports—one job taken off your team, at a fixed price.',
		includes: ['Tested on your real cases', 'Connected to the tools you use', 'Your team only checks exceptions'],
		cta: 'quote',
	},
];

export const aiOpsOffer = {
	title: 'Keep it running with AI Ops',
	usd: 'from $400 / month',
	inr: 'from ₹25,000 / month',
	body: 'Monitoring, fixes, small changes and a monthly hours-saved report—so the workflow keeps paying for itself.',
};
