/**
 * Previous flat mega-menu grouping (10 service columns, 5 industry columns, etc.).
 * Kept for reference and linked from /archive/v1 — routes and catalog JSON are unchanged.
 */
export const legacyNavNotes = {
	version: 'v1-prompt-catalog',
	description:
		'Prompt Parts 1–4 catalog plus Nexzem content import. Header shows Services, Industries, Technologies only; Hire, Products/Solutions, Resources and related hubs live under /archive/v1.',
	preservedRoutes: [
		'/solutions',
		'/solutions/:slug',
		'/digital-transformation',
		'/digital-transformation/:slug',
		'/services',
		'/services/:slug',
		'/industries',
		'/industries/:slug',
		'/technologies',
		'/technologies/:slug',
		'/hire-developers',
		'/hire-developers/:slug',
	],
} as const;