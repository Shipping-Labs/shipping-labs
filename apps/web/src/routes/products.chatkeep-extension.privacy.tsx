import type { Route } from './+types/products.chatkeep-extension.privacy';
import { seo } from '@/lib/seo';
import { socialImage, studioContact } from '@/data/site';
import { PageIntro } from '@/components/page-intro';
import { CHATKEEP_PATH } from '@/components/chatkeep/launch';
import '@/components/chatkeep/chatkeep.css';

/** Linked from the Chrome Web Store listing. Change the date only when the policy changes. */
const EFFECTIVE = '1 January 2027';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'ChatKeep Privacy Policy | Shipping Labs',
			description:
				'ChatKeep runs on your computer. Your ChatGPT, Claude and Gemini conversations are never sent to Shipping Labs or anyone else.',
			image: socialImage,
			path: `${CHATKEEP_PATH}/privacy`,
		},
	);
}

export default function ChatkeepPrivacyPage() {
	return (
		<div className="ck-page">
			<PageIntro
				label="CHATKEEP"
				title="ChatKeep privacy policy."
				description={`Effective ${EFFECTIVE}. Shipping Labs makes the ChatKeep browser extension.`}
			/>
			<article className="ck-legal">
				<p className="ck-short">ChatKeep runs on your computer. Your conversations are never sent to us or to anyone else.</p>

				<h2>What ChatKeep reads</h2>
				<p>
					When you are signed in to chatgpt.com, claude.ai or gemini.google.com, ChatKeep reads your own conversations on those
					sites, using the same requests the sites’ own web apps make. It does nothing on any other website, and it never clicks,
					types or changes anything on these sites.
				</p>

				<h2>Where your data goes</h2>
				<p>
					Conversations are saved in the extension’s local storage in your browser, and as Markdown files in a folder on your
					computer that you choose. They are not uploaded anywhere. We have no server that receives them.
				</p>

				<h2>Licence check</h2>
				<p>
					If you buy ChatKeep Pro and enter a licence key, the extension sends that key and a randomly generated device name to our
					payment provider, Dodo Payments, to activate it, and re-checks it at most every 30 days. No conversation content is ever
					included. Dodo Payments processes your purchase under its own privacy policy. Your purchase email is known to Dodo
					Payments and to us, so we can provide support and refunds.
				</p>

				<h2>What we don’t do</h2>
				<p>
					No analytics, tracking or advertising in the extension. No selling or sharing of data. No use of your conversations for
					any purpose, including training AI models.
				</p>

				<h2>Waitlist</h2>
				<p>
					If you join the ChatKeep waitlist on this website, we store your email address and the answers you tick, and use them
					only to tell you when ChatKeep is available. Ask us to delete them at any time.
				</p>

				<h2>Your control</h2>
				<p>
					Removing the extension deletes its local storage. The Markdown files you saved stay in your folder until you delete
					them. Free users share nothing with us at all.
				</p>

				<h2>Changes</h2>
				<p>If this policy changes in a way that affects your data, we will say so in the extension before the change takes effect.</p>

				<h2>Contact</h2>
				<p>
					<a className="text-link" href={`mailto:${studioContact.email}?subject=ChatKeep%20privacy`}>
						{studioContact.email}
					</a>
				</p>
			</article>
		</div>
	);
}
