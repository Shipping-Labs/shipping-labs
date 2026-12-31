/**
 * Schema.org data describing the business, shared by pages that publish structured data.
 * Contact details come from `studioContact`, services from the live service menu.
 */
import { visibleServiceClusters } from '@/data/mega-menu';
import { entryOffers } from '@/data/entry-offers';
import { studioContact, studioSocialSameAs } from '@/data/site';
import type { VisitorCurrency } from '@/lib/visitor-currency';

const at = (origin: string, path: string) => `${origin}${path}`;

/** The studio as a LocalBusiness (ProfessionalService) with contact, address and services. */
export function businessSchema(origin: string) {
	return {
		'@context': 'https://schema.org',
		'@type': 'ProfessionalService',
		'@id': at(origin, '/#business'),
		name: 'Shipping Labs',
		url: at(origin, '/'),
		logo: at(origin, '/android-chrome-512x512.png'),
		image: at(origin, '/og-image.png'),
		description:
			'Software studio building AI automations and chatbots, custom software, web and mobile apps and MVPs, and modernising legacy systems for growing businesses.',
		email: studioContact.email,
		telephone: studioContact.phone.replace(/\s+/g, ''),
		address: {
			'@type': 'PostalAddress',
			addressLocality: 'Andheri, Mumbai',
			addressRegion: 'Maharashtra',
			addressCountry: 'IN',
		},
		areaServed: ['IN', 'Worldwide'],
		priceRange: '$$',
		sameAs: studioSocialSameAs(),
		contactPoint: {
			'@type': 'ContactPoint',
			contactType: 'sales',
			email: studioContact.email,
			telephone: studioContact.phone.replace(/\s+/g, ''),
			availableLanguage: ['English', 'Hindi'],
		},
		hasOfferCatalog: {
			'@type': 'OfferCatalog',
			name: 'Services',
			itemListElement: visibleServiceClusters().map(cluster => ({
				'@type': 'OfferCatalog',
				name: cluster.label,
				itemListElement: cluster.items.map(item => ({
					'@type': 'Offer',
					itemOffered: { '@type': 'Service', name: item.title, url: at(origin, item.path) },
				})),
			})),
		},
	};
}

export function websiteSchema(origin: string) {
	return {
		'@context': 'https://schema.org',
		'@type': 'WebSite',
		name: 'Shipping Labs',
		url: at(origin, '/'),
		publisher: { '@id': at(origin, '/#business') },
	};
}

/** Fixed-price entry offers as Offer items, priced in the visitor's currency. */
export function entryOffersSchema(origin: string, currency: VisitorCurrency) {
	return {
		'@context': 'https://schema.org',
		'@type': 'OfferCatalog',
		name: 'Fixed-price ways to start',
		url: at(origin, '/start'),
		itemListElement: entryOffers.map(offer => {
			const label = currency === 'INR' ? offer.inr : offer.usd;
			const amount = Number(label.replace(/[^0-9]/g, '') || 0);
			return {
				'@type': 'Offer',
				name: offer.title,
				description: offer.body,
				priceSpecification: {
					'@type': 'PriceSpecification',
					...(amount === 0 ? { price: 0 } : { minPrice: amount }),
					priceCurrency: currency,
				},
				seller: { '@id': at(origin, '/#business') },
			};
		}),
	};
}

export function faqSchema(items: ReadonlyArray<{ q: string; a: string }>) {
	return {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: items.map(item => ({
			'@type': 'Question',
			name: item.q,
			acceptedAnswer: { '@type': 'Answer', text: item.a },
		})),
	};
}
