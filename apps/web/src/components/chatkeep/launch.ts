/**
 * ChatKeep launch switch — the only file to edit on launch day.
 *
 * 'waitlist': the page collects emails (PocketBase `product_waitlist`).
 * 'live':     the page shows "Add to Chrome" and "Buy Pro" instead.
 *
 * 'live' needs storeUrl and checkoutUrl; with either missing the page stays
 * in waitlist mode, so a half-filled switch can never show a dead button.
 */
export const chatkeepLaunch = {
	mode: 'waitlist' as 'waitlist' | 'live',
	/** Chrome Web Store listing, e.g. https://chromewebstore.google.com/detail/chatkeep/<id> */
	storeUrl: '',
	/** Dodo Payments hosted checkout link for ChatKeep Pro ($35 one-time). */
	checkoutUrl: '',
	/** Public source repository, once it is published. Leave empty to hide the link. */
	sourceUrl: '',
};

export const chatkeepIsLive = () =>
	chatkeepLaunch.mode === 'live' && /^https:\/\//.test(chatkeepLaunch.storeUrl) && /^https:\/\//.test(chatkeepLaunch.checkoutUrl);

export const CHATKEEP_PATH = '/products/chatkeep-extension';
