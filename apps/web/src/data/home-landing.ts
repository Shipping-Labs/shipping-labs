/** SEO-focused copy for the home page below the hero (hero unchanged). */

export type HomeServiceLink = { label: string; to: string };

export type HomeServicePreviewRow = {
	number: string;
	title: string;
	description: string;
	links: HomeServiceLink[];
};

export const homeLandingServiceHeading =
	'One partner for AI, software, web and mobile.';

export const homeLandingServicePreview: HomeServicePreviewRow[] = [
	{
		number: '01',
		title: 'AI & data',
		description:
			'AI automations and chatbots for the work that piles up. Supplier bills go into your books, customer messages get answered 24/7, leads get sorted for sales, and staff find answers in seconds—with a person stepping in when it matters.',
		links: [
			{ label: 'AI & automation studio', to: '/services/ai-automation-studio' },
			{ label: 'AI chatbot development', to: '/services/ai-chatbot-development' },
		],
	},
	{
		number: '02',
		title: 'Web & mobile',
		description:
			'Websites that bring in enquiries, customer portals and dashboards that run your operations, and iOS or Android apps your customers keep opening.',
		links: [
			{ label: 'Website development', to: '/services/website-development' },
			{ label: 'Web application development', to: '/services/web-application-development' },
			{ label: 'Mobile app development', to: '/services/mobile-app-development' },
			{ label: 'Landing pages', to: '/services/landing-pages' },
		],
	},
	{
		number: '03',
		title: 'Custom software',
		description:
			'Software shaped around how your team works—from an MVP you can put in front of real users to the internal tool that replaces spreadsheets and copy-paste between systems.',
		links: [
			{ label: 'Custom software development', to: '/services/custom-software-development' },
			{ label: 'MVP development', to: '/services/mvp-development' },
		],
	},
	{
		number: '04',
		title: 'Legacy modernisation',
		description:
			'Old software slowing you down? We rebuild or upgrade it in stages—moving it to the cloud, keeping the business running—so it is faster, safer and easier to grow.',
		links: [{ label: 'Legacy software modernisation', to: '/services/legacy-modernization' }],
	},
	{
		number: '05',
		title: 'Enterprise & automation',
		description:
			'ERP and CRM set up around how you actually sell and operate, plus integrations that stop teams copying data between systems.',
		links: [
			{ label: 'ERP solutions', to: '/services/erp-solutions' },
			{ label: 'CRM solutions', to: '/services/crm-solutions' },
		],
	},
];

export const homeLandingSteps = [
	{
		title: 'Discover',
		description:
			'We learn your goals, who will use it, and the problem the first version has to solve. You talk directly to the people building it—no account-manager relay.',
	},
	{
		title: 'Design',
		description:
			'We map the flows and screens, and prototype when it helps, before we write code. You review while changes are still cheap.',
	},
	{
		title: 'Build & check',
		description:
			'We build and test the main paths your team will use every day, with staging you can click through before go-live.',
	},
	{
		title: 'Launch & improve',
		description:
			'We help you go live, train your team on what changed, and plan the next improvements from real usage—not guesses.',
	},
] as const;

export const homeContactLede =
	'A few lines about the product, who it is for, and what the first version should do are enough. Our team reads every inquiry and replies with honest advice and clear next steps—even if we are not the right fit.';