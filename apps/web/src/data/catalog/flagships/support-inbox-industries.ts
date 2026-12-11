export type SupportChannel = 'email' | 'form' | 'chat';

export type SupportInboxRow = {
	id: string;
	from: string;
	channel: SupportChannel;
	subject: string;
	preview: string;
	time: string;
};

export type SupportResolution = 'approve' | 'completed' | 'escalate';

export type SupportStory = {
	focusId: string;
	steps: string[];
	outcomeTitle: string;
	outcomeHint: string;
	mode: 'auto' | 'human';
	resolution: SupportResolution;
	/** Short lines on the final resolution screen */
	resolutionPoints: string[];
	/** Fintech approval — sample of what would send */
	draftPreview?: string;
	escalateTo?: string;
};

export type SupportIndustry = {
	id: string;
	label: string;
	tabHint: string;
	inboxTitle: string;
	rows: SupportInboxRow[];
	auto: SupportStory;
	human: SupportStory;
};

const channelLabel: Record<SupportChannel, string> = {
	email: 'Email',
	form: 'Website form',
	chat: 'Live chat',
};

export function channelName(c: SupportChannel) {
	return channelLabel[c];
}

/** Only fintech money flows need human approve-before-send in this demo */
export function storyNeedsApproval(industryId: string, story: SupportStory) {
	return industryId === 'fintech' && story.mode === 'auto';
}

export const supportIndustries: SupportIndustry[] = [
	{
		id: 'fintech',
		label: 'Fintech',
		tabHint: 'Refunds & accounts',
		inboxTitle: 'Money questions',
		rows: [
			{ id: 'f1', from: 'Alex R.', channel: 'email', subject: 'Refund for duplicate charge', preview: 'I was charged twice on the 8th…', time: '8:40' },
			{ id: 'f2', from: 'Sam K.', channel: 'chat', subject: 'Card frozen after travel', preview: 'I’m in Lisbon and payments fail…', time: '9:05' },
			{ id: 'f3', from: 'Guest', channel: 'form', subject: 'Update billing address', preview: 'Submitted KYC docs yesterday…', time: '9:22' },
			{ id: 'f4', from: 'Nina P.', channel: 'email', subject: 'Wire transfer status', preview: 'Expected today before 5pm…', time: '9:50' },
		],
		auto: {
			focusId: 'f1',
			mode: 'auto',
			resolution: 'approve',
			steps: [
				'Message joins the support workflow',
				'AI reads payment history and policy',
				'Draft reply + follow-up steps built',
				'Held for compliance approve-to-send',
			],
			outcomeTitle: 'Refund reply ready for a person',
			outcomeHint: 'Payments and refunds stay under your rules—nothing sends without approval.',
			draftPreview:
				'Hi Alex — we see both charges. We’re starting a refund on the duplicate; expect it in 3–5 business days. Reply if anything looks wrong.',
			resolutionPoints: [
				'Duplicate charge matched in ledger',
				'Refund steps included in the draft',
				'Follow-up scheduled if no customer reply in 3 days',
			],
		},
		human: {
			focusId: 'f2',
			mode: 'human',
			resolution: 'escalate',
			steps: [
				'Message joins the support workflow',
				'AI spots fraud / ID checks needed',
				'Context packaged for a human owner',
				'Escalation sent to the right queue',
			],
			outcomeTitle: 'With Fraud & risk team',
			outcomeHint: 'They continue the chat with full context—AI does not unblock the card alone.',
			escalateTo: 'Fraud & risk',
			resolutionPoints: [
				'Live chat transcript attached',
				'Travel location + failed payment attempts',
				'Suggested checks — ID verify, not auto-unblock',
			],
		},
	},
	{
		id: 'realestate',
		label: 'Real estate',
		tabHint: 'Viewings & leases',
		inboxTitle: 'Buyers and tenants',
		rows: [
			{ id: 'r1', from: 'Jordan L.', channel: 'form', subject: 'Book a viewing — 2-bed flat', preview: 'Available Saturday afternoon?…', time: '8:15' },
			{ id: 'r2', from: 'Lee & Co', channel: 'email', subject: 'Lease PDF — parking clause', preview: 'Can you confirm bay 12 is included?…', time: '8:55' },
			{ id: 'r3', from: 'Visitor', channel: 'chat', subject: 'Offer amount question', preview: 'We want to bid but need guidance…', time: '9:18' },
			{ id: 'r4', from: 'Marta S.', channel: 'email', subject: 'Deposit return timeline', preview: 'Moved out last Friday…', time: '10:02' },
		],
		auto: {
			focusId: 'r1',
			mode: 'auto',
			resolution: 'completed',
			steps: [
				'Enquiry enters the workflow',
				'AI matches listing and calendar rules',
				'Saturday slots attached to the reply',
				'Viewing invite sent to Jordan',
			],
			outcomeTitle: 'Viewing booked — customer notified',
			outcomeHint: 'If they don’t confirm, the workflow can send a polite nudge on the timing you set.',
			resolutionPoints: [
				'Sat 2:00pm & 4:30pm offered from your calendar',
				'Listing link + agent contact included',
				'Reminder queued for 24h before the slot',
			],
		},
		human: {
			focusId: 'r3',
			mode: 'human',
			resolution: 'escalate',
			steps: [
				'Chat enters the workflow',
				'Offer terms need negotiator judgment',
				'AI summarizes intent and numbers asked',
				'Routed to listings negotiator',
			],
			outcomeTitle: 'With Senior negotiator',
			outcomeHint: 'Pricing and bids stay with a person—AI only captured what was asked.',
			escalateTo: 'Senior negotiator',
			resolutionPoints: [
				'Bid range the visitor mentioned',
				'Comparable listing notes from your CRM',
				'Chat marked: needs pricing judgment',
			],
		},
	},
	{
		id: 'clinics',
		label: 'Clinics',
		tabHint: 'Appointments & care',
		inboxTitle: 'Patient messages',
		rows: [
			{ id: 'c1', from: 'Maria G.', channel: 'form', subject: 'Move appointment to Thursday', preview: 'Same doctor if possible…', time: '7:50' },
			{ id: 'c2', from: 'Tom H.', channel: 'email', subject: 'Insurance pre-auth number', preview: 'Clinic asked me to send it…', time: '8:30' },
			{ id: 'c3', from: 'Guest', channel: 'chat', subject: 'Chest pain since last night', preview: 'Should I come in or call 111?…', time: '9:00' },
			{ id: 'c4', from: 'Priya D.', channel: 'email', subject: 'Prescription refill request', preview: 'Running low on inhaler…', time: '9:44' },
		],
		auto: {
			focusId: 'c1',
			mode: 'auto',
			resolution: 'completed',
			steps: [
				'Request enters the workflow',
				'AI checks schedule and booking rules',
				'Two Thursday slots found with Dr Lee',
				'Reschedule confirmation sent to Maria',
			],
			outcomeTitle: 'Appointment moved — patient notified',
			outcomeHint: 'Routine scheduling runs end-to-end; front desk sees it in the diary.',
			resolutionPoints: [
				'Thu 9:20am or 11:40am with Dr Lee',
				'SMS + email confirmation sent',
				'Old slot released in the system',
			],
		},
		human: {
			focusId: 'c3',
			mode: 'human',
			resolution: 'escalate',
			steps: [
				'Urgent chat enters the workflow',
				'AI will not auto-reply on symptoms',
				'Safety note attached for clinical staff',
				'Escalated to nursing triage',
			],
			outcomeTitle: 'With Nursing triage',
			outcomeHint: 'Clinical staff own the reply—AI never diagnoses from chat.',
			escalateTo: 'Nursing triage',
			resolutionPoints: [
				'Symptom summary in patient’s words',
				'Urgency flagged · no auto message sent',
				'On-call nurse notified on dashboard',
			],
		},
	},
	{
		id: 'retail',
		label: 'Retail',
		tabHint: 'Orders & returns',
		inboxTitle: 'Shopper help',
		rows: [
			{ id: 's1', from: 'Chris W.', channel: 'chat', subject: 'Where is order #8842?', preview: 'Says delivered but nothing arrived…', time: '8:05' },
			{ id: 's2', from: 'Elena M.', channel: 'email', subject: 'Return damaged shoes', preview: 'Photos attached — size 8…', time: '8:48' },
			{ id: 's3', from: 'Guest', channel: 'form', subject: 'Change delivery address', preview: 'Leaves warehouse today…', time: '9:12' },
			{ id: 's4', from: 'Omar J.', channel: 'email', subject: 'Gift card not applied', preview: 'Code GC-2291 at checkout…', time: '9:55' },
		],
		auto: {
			focusId: 's1',
			mode: 'auto',
			resolution: 'completed',
			steps: [
				'Chat joins the support workflow',
				'AI pulls order, carrier, and policy',
				'Tracking link + apology composed',
				'Reply sent in the chat thread',
			],
			outcomeTitle: 'Customer updated in chat',
			outcomeHint: 'If the parcel is still missing in 48h, the workflow opens a carrier claim automatically.',
			resolutionPoints: [
				'Carrier trace shows “left at mailroom”',
				'Tracking link + what to do next',
				'48h follow-up queued if still missing',
			],
		},
		human: {
			focusId: 's2',
			mode: 'human',
			resolution: 'escalate',
			steps: [
				'Return case enters the workflow',
				'AI files photos and order details',
				'Damage refund needs human sign-off',
				'Routed to Returns desk',
			],
			outcomeTitle: 'With Returns desk',
			outcomeHint: 'Refunds for damage stay with returns—AI sorted the case file.',
			escalateTo: 'Returns desk',
			resolutionPoints: [
				'Photos + SKU matched to order #7710',
				'Return policy snippet for agent',
				'Priority queue — damaged goods',
			],
		},
	},
];