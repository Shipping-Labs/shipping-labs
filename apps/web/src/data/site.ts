export const navigation = [
  { label: "Services", to: "/services" },
  { label: "Industries", to: "/industries" },
  { label: "Technologies", to: "/technologies" },
  { label: "Pricing", to: "/pricing" },
];

/** Footer and sitemap — live pages only (matches header / mega menu). */
export const liveFooterCompanyLinks = [
  { label: "How we work", to: "/how-it-works" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "Careers", to: "/careers" },
  { label: "FAQ", to: "/faq" },
  { label: "Sitemap", to: "/sitemap" },
] as const;

export const liveFooterLegalLinks = [
  { label: "Privacy", to: "/privacy" },
  { label: "Terms", to: "/terms" },
] as const;

/** @deprecated Use liveFooterCompanyLinks + liveFooterLegalLinks */
export const footerLinks = [...liveFooterCompanyLinks, ...liveFooterLegalLinks];

export const studioLegal = {
  tradeName: "Shipping Labs",
  policyEffectiveDate: "19 December 2026",
  governingLaw: "India",
  jurisdiction: "Mumbai, Maharashtra",
} as const;

export const socialImage =
  "https://images.hostinger.com/a5569a14-27be-4d04-8c83-ce3e2787d37f/3bc5e2aa-7e75-49ab-a4cb-8819173fbeb0.png";

/** Public reach-out details shown on contact, footer-adjacent copy, and legal pages. */
export const studioContact = {
  email: "helllo@shipping-labs.in",
  phone: "+91 8431739461",
  phoneDisplay: "+91 84317 39461",
  addressDisplay: "Andheri, Mumbai, Maharashtra, India",
} as const;

/**
 * Edit these paths/URLs — production can override Calendly with `CALENDLY_SCHEDULING_URL` in env.
 */
export const studioBooking = {
  calendlySchedulingPath: "https://calendly.com/devs-vipul/discovery-call",
  bookCtaLabel: "Book your slot",
  bookCtaShortLabel: "Book a call",
  /** Secondary CTA — scrolls to the proposal form on the home page. */
  formCtaLabel: "Submit a proposal",
  formSubmitLabel: "Send proposal",
} as const;

export type StudioSocialLink = {
  id: "instagram" | "whatsapp" | "facebook";
  label: string;
  href: string;
};

/** Instagram, WhatsApp, Facebook only — edit `href` values to your real profiles. */
export const studioSocialLinks: StudioSocialLink[] = [
  {
    id: "instagram",
    label: "Instagram",
    href: "https://instagram.com/shipping.labs",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: "https://wa.me/918431739461",
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/shipping.labs",
  },
];

export function visibleStudioSocialLinks(): StudioSocialLink[] {
  return studioSocialLinks.filter((link) => link.href.trim().length > 0);
}

export function studioSocialSameAs(): string[] {
  return visibleStudioSocialLinks().map((link) => link.href);
}

export const services = [
	{
		number: '01',
		title: 'AI & data',
		description: 'Chatbots, smart search, and reports that use your data — set up for jobs your staff do every day.',
		tag: 'AI & CHATBOTS / YOUR DATA',
	},
	{
		number: '02',
		title: 'Web & mobile',
		description: 'Customer-facing sites and apps, plus tools your team uses on the web or on their phone.',
		tag: 'WEBSITES / APPS / PHONES',
	},
	{
		number: '03',
		title: 'Custom software',
		description: 'Programs and online tools built for your business — including a first version you can try with real users.',
		tag: 'CUSTOM SOFTWARE / ONLINE TOOLS',
	},
	{
		number: '04',
		title: 'Design & experience',
		description: 'Clear screens and clickable prototypes so everyone agrees before you spend on build.',
		tag: 'PRODUCT DESIGN / UI / UX',
	},
	{
		number: '05',
		title: 'Cloud & updates',
		description: 'Move apps to the cloud or refresh older systems so they are faster, safer, and easier to run.',
		tag: 'CLOUD / MOVE & UPDATE',
	},
	{
		number: '06',
		title: 'Enterprise & automation',
		description: 'Connect business systems and automate repetitive processes across your organization.',
		tag: 'INTEGRATIONS / CRM / AUTOMATION',
	},
	{
		number: '07',
		title: 'Quality & security',
		description: 'Testing and security considerations across the software development lifecycle.',
		tag: 'QA / TESTING / SECURITY',
	},
	{
		number: '08',
		title: 'Digital growth',
		description: 'Digital marketing, search and content to help people find and understand your business.',
		tag: 'SEO / CONTENT / MARKETING',
	},
	{
		number: '09',
		title: 'Emerging technology',
		description: 'Explore blockchain and other emerging technologies where they fit the problem.',
		tag: 'BLOCKCHAIN / EMERGING TECH',
	},
];

export const steps = [
	{ title: 'Discover', description: 'We listen to your goals, who will use it, and what problem you want fixed.', detail: 'We discuss the context, requirements and constraints.' },
	{ title: 'Design', description: 'We sketch how it should look and work before we write code.', detail: 'The approach can include flows, interfaces and prototypes.' },
	{ title: 'Build & check', description: 'We build it and walk through the main tasks to make sure they work.', detail: 'The work is shaped around the needs of the project.' },
	{ title: 'Launch & improve', description: 'We help you go live and plan updates as you learn from real users.', detail: 'Further improvements and support can be discussed as your needs change.' },
];

export const studioBeliefs = [
	'Speed without giving up quality or maintainability.',
	'Design, engineering, testing and digital growth as one connected discipline.',
	'Practical decisions, honest scope and straightforward communication.',
	'Products shaped for launch, learning and long-term iteration.',
];

export const studioStats = [
	{ value: '4 stages', label: 'Discovery, design, build and launch shape the work.' },
	{ value: '9 services', label: 'Product, engineering, AI, cloud and growth capabilities.' },
	{ value: '1 studio', label: 'A compact team designed for hands-on collaboration.' },
	{ value: '0 fluff', label: 'Clear recommendations and practical next steps.' },
];

export const portfolioProjects = [
	{
		category: 'FINTECH PLATFORM',
		title: 'A product and engineering reset for a growing finance team.',
		description: 'Reframed the core journeys, clarified the product structure and aligned delivery around a launch-ready web platform.',
		tags: ['PRODUCT STRATEGY', 'UI / UX', 'WEB APP'],
	},
	{
		category: 'HEALTH SERVICE',
		title: 'A simpler digital experience for appointments and follow-up.',
		description: 'Mapped the service flows, designed the patient-facing interface and supported implementation around the moments that mattered most.',
		tags: ['SERVICE DESIGN', 'FRONTEND', 'CONTENT'],
	},
	{
		category: 'OPERATIONS SOFTWARE',
		title: 'A custom internal tool built around how the team already works.',
		description: 'Turned a patchwork of manual steps into a clearer workflow with tailored software, integrations and reporting.',
		tags: ['CUSTOM SOFTWARE', 'AUTOMATION', 'INTEGRATIONS'],
	},
];

export const careerFocus = [
	'Product-minded engineers who care about the details as much as delivery.',
	'Designers who can move from rough thinking to usable interfaces.',
	'People who communicate clearly and like working close to the problem.',
];

export const legalSummaries = {
	privacy: [
		'We use contact and careers form data to reply, scope work and improve the site—we do not sell personal data.',
		'Calendly, hosting and form providers process data on our behalf under this policy.',
		`Questions: ${studioContact.email}.`,
	],
	terms: [
		'Site use is governed by these terms; paid projects are governed by a signed scope or agreement.',
		'You own bespoke deliverables when agreed and paid for; pre-existing studio tools stay ours.',
		'Payment and cancellation rules live in your project agreement and in the payments section here.',
	],
};