import type { Route } from './+types/start';
import { seo, siteOriginFrom } from '@/lib/seo';
import { entryOffersSchema, faqSchema } from '@/lib/business-schema';
import { socialImage } from '@/data/site';
import { PageIntro } from '@/components/page-intro';
import { EntryOffers } from '@/components/start/entry-offers';
import { DemoBuildsSection } from '@/components/start/demo-builds-section';
import { FaqList } from '@/components/catalog/faq-list';
import { ContactCallout } from '@/components/contact-callout';
import { currencyFromRequest } from '@/lib/visitor-currency';
import { useVisitorCurrency } from '@/hooks/use-visitor-currency';

export function loader({ request }: Route.LoaderArgs) {
	return { currency: currencyFromRequest(request) };
}

const steps = [
	{ title: 'Free check', body: 'A 20-minute call. You describe the task; we tell you if it is worth automating.' },
	{ title: 'Fixed price and date', body: 'A short proposal: what it does, what it connects to, the price and the go-live date.' },
	{ title: 'Weekly demos', body: 'You see it working on your real cases before launch—no surprises at the end.' },
	{ title: 'Live and supported', body: 'We take it live, show your team how it works, and keep it running if you want.' },
];

const faqs = [
	{
		q: 'What kind of jobs can you automate?',
		a: 'Anything repetitive with a clear pattern: lead follow-up, invoice and bill entry, sorting support emails, copying data between tools, weekly reports, document checks. If it needs judgment, the workflow hands it to a person.',
	},
	{
		q: 'Do we need to change the tools we use?',
		a: 'Usually not. We connect to what you already use—email, WhatsApp, your CRM, accounting software, spreadsheets—so your team keeps working the way it does today.',
	},
	{
		q: 'What does "from" mean in the price?',
		a: 'It is the starting price for a focused job. More systems, steps or edge cases raise it. You get one fixed price in writing before any work starts.',
	},
	{
		q: 'What if it is not working by the agreed date?',
		a: 'We keep working at no extra cost until it does the agreed job.',
	},
	{
		q: 'What happens after launch?',
		a: 'It is yours. You can run it as it is, or keep us on AI Ops for monitoring, fixes, small changes and a monthly report on hours saved.',
	},
	{
		q: 'Can you build bigger things too?',
		a: 'Yes—chatbots, internal tools, web and mobile apps and full products. Many clients start with one workflow and grow from there. See the pricing page for typical ranges.',
	},
];

export function meta({ matches, location, loaderData }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'Start Here: Fixed-Price AI Automation | Shipping Labs',
			description:
				'Start small with a free automation check, a paid audit, or one workflow live in about two weeks at a fixed price. Lead follow-up, invoice entry, inbox sorting and more.',
			image: socialImage,
			jsonLd: [
				entryOffersSchema(siteOriginFrom(matches), loaderData?.currency ?? 'USD'),
				faqSchema(faqs),
			],
		},
	);
}

export default function StartPage({ loaderData }: Route.ComponentProps) {
	const currency = useVisitorCurrency(loaderData?.currency);
	return (
		<>
			<PageIntro
				label="START HERE"
				title="Take one repetitive job off your team."
				description="Lead follow-up, invoice entry, inbox sorting, weekly reports—we make one job run by itself in about two weeks, at a fixed price. Your team only checks the exceptions."
			/>
			<EntryOffers currency={currency} />
			<DemoBuildsSection />
			<section className="section catalog-section">
				<div className="section-heading">
					<div>
						<p className="eyebrow">HOW IT WORKS</p>
						<h2>From first call to running workflow.</h2>
					</div>
				</div>
				<div className="related-grid">
					{steps.map((step, i) => (
						<article key={step.title} className="related-card">
							<span className="micro-label">STEP 0{i + 1}</span>
							<strong>{step.title}</strong>
							<p>{step.body}</p>
						</article>
					))}
				</div>
			</section>
			<FaqList items={faqs} title="Questions before you start" />
			<ContactCallout />
		</>
	);
}
