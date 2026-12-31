/**
 * Lemon Squeezy migration service — the only file to edit for links.
 *
 * Booking uses the site's Calendly (`BookCallButton` / `studioBooking`),
 * email uses `studioContact.email` (hello@shipping-labs.in).
 */
export const lsMigration = {
	/** Public ls-export repository, once it is published. Leave empty to hide the link. */
	exportToolUrl: '',
	/** Lemon Squeezy stops processing payments at the end of this day (UTC). */
	cutoffUtc: Date.UTC(2027, 2, 31, 23, 59, 59),
};

export const LS_MIGRATION_PATH = '/products/lemon-squeezy-migration';
