import type { CatalogFaq } from '@/data/catalog';
import type { ServiceJourneyStep } from '@/data/catalog/flagships/service-experience-types';
import type { StudioBentoItem } from '@/data/studio-bento';

export const LEGACY_HERO_STEPS = [
	{ index: '01', label: 'Discover' },
	{ index: '02', label: 'Roadmap' },
	{ index: '03', label: 'Modernize' },
	{ index: '04', label: 'Validate' },
	{ index: '05', label: 'Cutover' },
] as const;

export const LEGACY_WARNING_SIGNS = [
	{
		title: 'Maintenance is getting expensive',
		body: 'Small updates need heavy effort, and fixes in one area sometimes break another.',
	},
	{
		title: 'Technology is falling behind',
		body: 'Unsupported runtimes, frameworks, or libraries no longer receive security updates.',
	},
	{
		title: 'The business cannot move quickly',
		body: 'New features, integrations, or workflow changes take longer than they should.',
	},
	{
		title: 'Knowledge is concentrated',
		body: 'A few people hold how the system works—and documentation is thin or stale.',
	},
	{
		title: 'The system struggles to scale',
		body: 'Performance and architecture limits show up as users, data, or transactions grow.',
	},
	{
		title: 'Data is hard to use',
		body: 'Reporting and integrations fight siloed databases and manual exports.',
	},
];

export const LEGACY_CAPABILITIES = [
	{
		index: '01',
		title: 'Legacy application assessment',
		body: 'We review code, architecture, infrastructure, data, and integrations—then recommend a practical path forward.',
	},
	{
		index: '02',
		title: 'Reengineering and rewriting',
		body: 'When limits are real, we rebuild with modern structure while preserving essential business behaviour.',
	},
	{
		index: '03',
		title: 'Desktop to web',
		body: 'Move Windows desktop tools to browser-based apps with workflows your operators already trust.',
	},
	{
		index: '04',
		title: 'Framework and platform upgrades',
		body: 'VB6, Classic ASP, older PHP, Java, .NET Framework—we upgrade toward supported stacks that fit your constraints.',
	},
	{
		index: '05',
		title: 'Database modernization',
		body: 'Schema analysis, cleansing, migration, and validation—including Access, FoxPro, SQL Server, MySQL, PostgreSQL.',
	},
	{
		index: '06',
		title: 'Architecture modernization',
		body: 'Modular design, services, and microservices where they earn their complexity—not as a default.',
	},
	{
		index: '07',
		title: 'Integration and APIs',
		body: 'Modern APIs and integration layers so legacy cores can talk to cloud and third-party systems.',
	},
	{
		index: '08',
		title: 'Testing and transition',
		body: 'Parity testing, migration validation, deployment planning, and controlled cutover with rollback where needed.',
	},
];

export const LEGACY_APPROACHES = [
	{
		title: 'Rehosting',
		body: 'Move to better infrastructure with limited application change when the app still does its job.',
	},
	{
		title: 'Refactoring',
		body: 'Improve structure and maintainability without changing what the business relies on day to day.',
	},
	{
		title: 'Replatforming',
		body: 'Upgrade the foundation with controlled app changes when the old platform blocks security or scale.',
	},
	{
		title: 'Rebuilding',
		body: 'A modern replacement when maintenance cost exceeds long-term value—using the old system as the spec.',
	},
	{
		title: 'Replacing',
		body: 'Evaluate commercial platforms when a packaged fit beats endless custom maintenance.',
	},
	{
		title: 'Incremental modernization',
		body: 'Strangler-style slices so new components take over while the existing system keeps running.',
	},
];

export const LEGACY_JOURNEY_STEPS: ServiceJourneyStep[] = [
	{
		title: 'Understand the existing system',
		summary:
			'We study applications, infrastructure, data, integrations, and real user workflows—what works, what hurts, and what must not break.',
	},
	{
		title: 'Recover business logic',
		summary:
			'Code, databases, docs, and people who run the shop—we document rules, calculations, and dependencies that never made it into a wiki.',
	},
	{
		title: 'Define the roadmap',
		summary:
			'Architecture direction, migration priorities, milestones, and risks—written before large-scale build starts.',
	},
	{
		title: 'Modernize incrementally',
		summary:
			'Upgrades, refactors, APIs, and rebuilt modules with continuous validation against agreed behaviour.',
	},
	{
		title: 'Migrate and validate data',
		summary:
			'Mapped transforms, test migrations, and side-by-side checks on the outputs your business trusts.',
	},
	{
		title: 'Deploy, transition, support',
		summary:
			'Production cutover, runbooks, training where needed, and retiring legacy only after sign-off.',
		wide: true,
	},
];

/** Max four — shown in the outcome CTA band after the journey */
export const LEGACY_OUTCOME_CTA_POINTS = [
	'Lower maintenance costs—and software that is easy to hire for',
	'Security and supportability without betting on end-of-life runtimes',
	'Room to ship features and integrations without weekend heroics',
	'A documented path from what runs today to what comes next',
] as const;

export const LEGACY_HANDOFF_PILLARS = [
	{
		title: 'A system you can explain',
		body: 'Architecture, dependencies, and business rules written down—not trapped in one person\'s head.',
	},
	{
		title: 'Data you can trust',
		body: 'Migrations validated against the reports, totals, and workflows the business already relies on.',
	},
	{
		title: 'Software ready for what’s next',
		body: 'Modern modules, APIs, and integrations—so new features ship in weeks, not quarters.',
	},
	{
		title: 'Transition without surprises',
		body: 'Careful switch-over planning, so the old system retires only when the new one is proven.',
	},
] as const;

export const LEGACY_LEGACY_TECH = [
	'Visual Basic 6 (VB6)',
	'Classic ASP',
	'Legacy PHP and older Java',
	'.NET Framework',
	'Delphi and FoxPro',
	'Microsoft Access',
	'Older SQL Server and MySQL',
];

export const LEGACY_MODERN_TECH = [
	'Backend: modern .NET, Java, Spring Boot, Node.js, Python',
	'Frontend: React, Angular, Vue, Next.js',
	'Databases: PostgreSQL, SQL Server, MySQL, MongoDB',
	'Architecture: modular monoliths, services, event-driven integration',
	'Infrastructure: cloud, containers, Kubernetes where it fits',
];

export const LEGACY_WHY_US = [
	{
		title: 'We understand before we rebuild',
		body: 'Behaviour, dependencies, and operations matter—not a greenfield fantasy.',
	},
	{
		title: 'Practical improvements first',
		body: 'Not every module needs replacement; we target value and feasibility.',
	},
	{
		title: 'Business continuity',
		body: 'Users, data integrity, and transition windows are planned—not hoped for.',
	},
	{
		title: 'Maintainable engineering',
		body: 'Clean, modern code that is easy to extend and hire for.',
	},
	{
		title: 'Transparent delivery',
		body: 'Progress and technical choices explained in plain business language.',
	},
];

export const LEGACY_INDUSTRIES = [
	{ title: 'Banking and finance', body: 'Core processing, reporting, and internal platforms.' },
	{ title: 'Manufacturing', body: 'Production, inventory, and plant systems.' },
	{ title: 'Retail and ecommerce', body: 'POS, orders, and customer operations.' },
	{ title: 'Healthcare', body: 'Administrative and workflow systems—scope assessed per regulation.' },
	{ title: 'Logistics', body: 'Fleet, warehouse, and tracking applications.' },
	{ title: 'Professional services', body: 'CRM, ERP, and custom enterprise tools.' },
];

export const LEGACY_DELIVERABLES = [
	'Existing application and risk assessment',
	'Architecture, dependency, and business-rule documentation',
	'Modernization strategy and roadmap',
	'Modernized modules, APIs, and integrations',
	'Database migration and validation reports',
	'Functional and regression test evidence',
	'Deployment, cutover, and rollback planning',
	'Technical documentation and user transition support',
];

export const LEGACY_DELIVERY_BENTO: StudioBentoItem[] = [
	{
		id: 'strategy',
		title: 'Assessment and roadmap',
		summary: 'Current-state review, risks, and a phased plan stakeholders can sign.',
		hoverSummary: 'Options per module—upgrade, refactor, strangler, or rebuild—before big spend.',
	},
	{
		id: 'product-ui',
		title: 'Modernized surfaces',
		summary: 'Web, desktop replacement, or admin tools that match real workflows.',
		hoverSummary: 'Operators involved early so cutover is not a surprise.',
	},
	{
		id: 'micro',
		title: 'Data you can trust',
		summary: 'Schema mapping, test migrations, and reconciled outputs.',
		hoverSummary: 'Side-by-side checks on the reports and totals the business already trusts.',
	},
	{
		id: 'seo',
		title: 'Integration layer',
		summary: 'REST APIs and connectors so the new core talks to cloud and SaaS.',
		hoverSummary: 'Fewer CSV bridges and brittle one-off scripts.',
	},
	{
		id: 'full-stack',
		wide: true,
		title: 'Switch-over and support',
		summary: 'Monitoring, rollback plans, and retirement of legacy only after the new system is proven.',
		hoverSummary: 'Support after go-live while your team settles in.',
	},
];

export const LEGACY_FAQS: CatalogFaq[] = [
	{
		q: 'What is legacy software modernization?',
		a: 'Improving, upgrading, restructuring, or replacing software that is hard to maintain, scale, secure, or integrate—while keeping the business knowledge that still matters.',
	},
	{
		q: 'When should we consider modernization?',
		a: 'When unsupported technology, rising maintenance cost, performance limits, or integration blockers slow the business. An assessment clarifies whether to upgrade, refactor, or replace.',
	},
	{
		q: 'How much does it cost?',
		a: 'Scope drives cost: size, code quality, data, integrations, and strategy (upgrade vs rebuild). We recommend starting with an assessment and a phased plan.',
	},
	{
		q: 'How long does a project take?',
		a: 'A focused upgrade is different from a multi-module enterprise cutover. Timeline is set after review and phased milestones—not a single guess upfront.',
	},
	{
		q: 'Can you modernize VB6, Delphi, or FoxPro?',
		a: 'Yes—these are common starting points. Options include modern .NET, web rebuilds, or database migration depending on behaviour and integrations.',
	},
	{
		q: 'Do we have to replace everything?',
		a: 'No. Refactoring, incremental strangler paths, and selective module replacement are often the right mix.',
	},
	{
		q: 'Can we modernize without stopping operations?',
		a: 'Often yes—via incremental delivery, parallel run, phased cutover, and rollback plans sized to your downtime tolerance.',
	},
	{
		q: 'What if business logic is undocumented?',
		a: 'We work from running behaviour, data, procedures, and staff interviews—and validate outputs against the legacy system.',
	},
	{
		q: 'Desktop to web—is that in scope?',
		a: 'Yes. We map desktop workflows, design web architecture, and migrate data with operators in the loop.',
	},
	{
		q: 'How do you prevent data loss in migration?',
		a: 'Mapping, test migrations, reconciliation checks, backups, and validation before production cutover.',
	},
	{
		q: 'What is the strangler pattern?',
		a: 'New components gradually handle selected functions while legacy keeps running until each slice is proven.',
	},
	{
		q: 'Refactor or rebuild—how do you decide?',
		a: 'Technical assessment, cost, risk, and how much the current architecture can support future needs.',
	},
	{
		q: 'What is the difference between modernization and migration?',
		a: 'Migration usually means moving workloads or data between environments. Modernization is broader—it can include migration plus code improvements, framework upgrades, architecture changes, and better long-term maintainability.',
	},
	{
		q: 'Which technologies do you use for modernization?',
		a: 'We match the destination to your app: modern .NET, Java, Spring Boot, Node.js, Python, React, Angular, PostgreSQL, SQL Server, and cloud infrastructure when it earns its place—not trend alone.',
	},
	{
		q: 'Will our team need training after go-live?',
		a: 'Depends on how much the UI and workflows change. We plan orientation, documentation, and role-based training when the experience shifts materially—and involve users during validation to reduce adoption friction.',
	},
	{
		q: 'Do you support the system after modernization?',
		a: 'Post-deployment support can be included in scope: fixes, monitoring, maintenance, and help during the transition window—all defined before sign-off.',
	},
];