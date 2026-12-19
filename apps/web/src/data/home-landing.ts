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
			'Chatbots, document search and workflow automation built on your data. Supplier bills go into your books, support messages get answered from approved content, and staff find answers in your internal docs, with a human stepping in when it matters.',
		links: [
			{ label: 'AI & automation studio', to: '/services/ai-automation-studio' },
			{ label: 'AI chatbot development', to: '/services/ai-chatbot-development' },
		],
	},
	{
		number: '02',
		title: 'Web & mobile',
		description:
			'Marketing websites, landing pages, customer portals, dashboards and iOS or Android apps, built for real users and handed over with store accounts, hosting and analytics in your name.',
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
			'Software shaped around how your team works, including a first version you can put in front of real users. It replaces shared spreadsheets and CSV handoffs, and it connects to the tools you already pay for.',
		links: [
			{ label: 'Custom software development', to: '/services/custom-software-development' },
			{ label: 'MVP development', to: '/services/mvp-development' },
		],
	},
	{
		number: '04',
		title: 'Cloud & updates',
		description:
			'Move apps to the cloud, or modernise older systems in stages with a cutover you can reverse, so they are faster, safer and easier to run.',
		links: [{ label: 'Legacy software modernisation', to: '/services/legacy-modernization' }],
	},
	{
		number: '05',
		title: 'Enterprise & automation',
		description:
			'ERP and CRM set up around your process, plus integrations that stop teams exporting CSVs between systems.',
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
			'We learn your goals, who will use it, and the problem the first version has to solve. You talk to people close to the work, not a handoff chain.',
	},
	{
		title: 'Design',
		description:
			'We map the flows and screens, and prototype when it helps, before we write code. You review while changes are still cheap.',
	},
	{
		title: 'Build & check',
		description:
			'Design and engineering happen in your repository, with reviews, tests on critical paths and a staging environment. Change requests are priced when they change outcomes.',
	},
	{
		title: 'Launch & improve',
		description:
			'We help you go live and hand over the repo, docs, environments and access. After that you can run the product without us, and we can stay on for improvements if you want.',
	},
] as const;

export const homeContactLede =
	'A few lines about the product, who it is for, and what the first version should do are enough. The founder or studio lead reads every inquiry and replies within one business day. After that comes a consultation, then a written estimate within 48 hours of enough detail.';