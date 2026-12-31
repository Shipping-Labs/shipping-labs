export const navigation = [
  { label: "Services", to: "/services" },
  { label: "Industries", to: "/industries" },
  { label: "Technologies", to: "/technologies" },
  { label: "Pricing", to: "/pricing" },
];

/** Footer company + legal links (matches header-adjacent live IA). */
export const liveFooterCompanyLinks = [
  { label: "Start here", to: "/start" },
  { label: "How we work", to: "/how-it-works" },
  { label: "Products", to: "/products" },
  { label: "Pricing", to: "/pricing" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "FAQ", to: "/faq" },
] as const;

export const liveFooterLegalLinks = [
  { label: "Privacy", to: "/privacy" },
  { label: "Terms", to: "/terms" },
] as const;

/** @deprecated Use liveFooterCompanyLinks + liveFooterLegalLinks */
export const footerLinks = [...liveFooterCompanyLinks, ...liveFooterLegalLinks];

export const studioLegal = {
  tradeName: "Shipping Labs",
  policyEffectiveDate: "31 December 2026",
  governingLaw: "India",
  jurisdiction: "Mumbai, Maharashtra",
} as const;

/** Default Open Graph / Twitter card (logo kit `og-image-dark`). */
export const socialImage = "/og-image.png";

/** Public reach-out details shown on contact, footer-adjacent copy, and legal pages. */
export const studioContact = {
  email: "hello@shipping-labs.in",
  phone: "+91 7304931520",
  phoneDisplay: "+91 73049 31520",
  addressDisplay: "Andheri, Mumbai, Maharashtra, India",
} as const;

/**
 * Edit these paths/URLs — production can override Calendly with `CALENDLY_SCHEDULING_URL` in env.
 */
/**
 * Public tag IDs (they appear in page source anyway). Env vars override at runtime:
 * GTM_CONTAINER_ID (set to `off` to disable) and GA_MEASUREMENT_ID.
 */
export const studioAnalytics = {
  gtmContainerId: "GTM-5NLLVWXT",
} as const;

export const studioBooking = {
  calendlySchedulingPath: "https://calendly.com/devs-vipul/discovery-call",
  bookCtaLabel: "Book a free call",
  bookCtaShortLabel: "Book a free call",
  /** Secondary CTA — scrolls to the quote form on the home page. */
  formCtaLabel: "Get a fixed quote",
  formSubmitLabel: "Request my quote",
  /** Header secondary CTA — fixed-price entry offers. */
  startCtaLabel: "Start here",
  startPath: "/start",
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
    href: "https://wa.me/917304931520",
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
		title: 'Cloud & updates',
		description: 'Move apps to the cloud or refresh older systems so they are faster, safer, and easier to run.',
		tag: 'CLOUD / MOVE & UPDATE',
	},
	{
		number: '05',
		title: 'Enterprise & automation',
		description: 'Connect business systems and automate repetitive processes across your organization.',
		tag: 'INTEGRATIONS / CRM / AUTOMATION',
	},
	{
		number: '06',
		title: 'Quality & security',
		description: 'Testing and security considerations across the software development lifecycle.',
		tag: 'QA / TESTING / SECURITY',
	},
	{
		number: '07',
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
	{ value: '7 services', label: 'Product, engineering, AI, cloud and automation capabilities.' },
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
