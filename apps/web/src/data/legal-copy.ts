import { studioContact, studioLegal } from '@/data/site';
import type { LegalSection } from '@/components/legal/legal-document';

const { email, phoneDisplay, addressDisplay } = studioContact;

export const privacyPolicySections: LegalSection[] = [
	{
		title: 'Who we are',
		paragraphs: [
			`${studioLegal.tradeName} (“we”, “us”) is a software studio based in ${addressDisplay}. We build software products, AI automations and chatbots, web and mobile apps, and modernise legacy software for businesses.`,
			`For privacy questions or requests, email ${email} or call ${phoneDisplay}.`,
		],
	},
	{
		title: 'Scope of this policy',
		paragraphs: [
			'This policy explains how we handle personal data when you use shipping-labs.in, book a call through Calendly, submit our contact form, or otherwise reach out to us.',
			'It does not cover third-party sites we link to (for example social networks or Calendly). Their policies apply when you use their services.',
		],
	},
	{
		title: 'Data we collect',
		paragraphs: [
			'We collect only what you choose to give us or what is needed to run the site securely.',
		],
		list: [
			'Contact and proposal forms: name, email, company or product name (optional), what you want built, your message, how you prefer us to reply (email or WhatsApp), and whether you requested an NDA.',
			'Email, phone and WhatsApp: if you contact us directly, we keep the messages and contact details you send so we can reply.',
			'Booking: when you schedule through Calendly, Calendly processes your name, email and meeting details under their policy.',
			'Technical logs: IP address, browser type, pages viewed, and similar server or analytics data used to keep the site reliable and to understand aggregate traffic.',
		],
	},
	{
		title: 'How we use personal data',
		paragraphs: [
			'We use your data to respond to inquiries, prepare proposals and estimates, schedule calls, operate and improve the website, and meet legal obligations.',
			'We do not sell personal data. We do not use contact details for unrelated mass marketing.',
		],
	},
	{
		title: 'Legal bases (where GDPR applies)',
		paragraphs: [
			'If you are in the UK or EEA, we rely on legitimate interests to respond to business inquiries and secure our services, on contract steps when you ask us to prepare a proposal, and on consent where you opt in to optional communications.',
		],
	},
	{
		title: 'Cookies and analytics',
		paragraphs: [
			'We use essential storage required for the site to work, and Google Analytics 4 (provided by Google) to understand which pages are visited, how visitors arrive and which buttons they use. Analytics data is aggregated; we do not use advertising cookies or ad personalisation.',
			'If you are in the EEA, UK or Switzerland, analytics cookies are only set after you choose “Allow analytics”. Elsewhere, analytics runs by default and you can decline. You can change your choice at any time with “Cookie settings” in the footer, or block cookies in your browser settings.',
			'Your consent choice is stored in your browser. Google may process analytics data outside your country; see Google’s privacy policy for how it handles this information.',
		],
	},
	{
		title: 'Sharing and processors',
		paragraphs: [
			'We use trusted providers for hosting, email, form storage, scheduling and analytics. They process data only on our instructions and for the purposes described here.',
			'We may disclose information if required by law or to protect rights, safety and the integrity of our services.',
		],
	},
	{
		title: 'International transfers',
		paragraphs: [
			'We are based in India and work with clients globally. Data may be processed in India and in countries where our processors operate. We use appropriate safeguards where required by law.',
		],
	},
	{
		title: 'Retention',
		paragraphs: [
			'We keep inquiry data for as long as needed to handle the conversation, maintain ordinary business records, and resolve disputes, then delete or anonymise it when it is no longer required.',
		],
	},
	{
		title: 'Security',
		paragraphs: [
			'We apply practical technical and organisational measures to protect personal data. No online transmission is completely secure; please avoid sending highly sensitive secrets through open form fields unless we have agreed a secure channel.',
		],
	},
	{
		title: 'Your rights',
		paragraphs: [
			'Depending on where you live, you may have rights to access, correct, delete or restrict use of your data, or to object to certain processing. India’s Digital Personal Data Protection Act and laws such as the GDPR may apply.',
			`Contact ${email} to exercise these rights. We may need to verify your identity. You may also complain to your local data protection authority.`,
			'Our services are aimed at businesses. Do not submit children’s personal data through our forms.',
		],
	},
	{
		title: 'Changes',
		paragraphs: [
			`We may update this policy from time to time. Material changes will be reflected on this page with an updated date (${studioLegal.policyEffectiveDate}).`,
		],
	},
];

export const termsSections: LegalSection[] = [
	{
		title: 'Agreement',
		paragraphs: [
			`These terms govern your use of shipping-labs.in and how preliminary conversations with ${studioLegal.tradeName} begin. They are not a substitute for a signed statement of work or master services agreement.`,
			`By using the site you agree to these terms. If you do not agree, please do not use the site.`,
		],
	},
	{
		title: 'About Shipping Labs',
		paragraphs: [
			`${studioLegal.tradeName} is a software studio offering software product development, AI automation and chatbots, web and mobile apps, and legacy modernisation from ${addressDisplay}.`,
			`Contact: ${email} · ${phoneDisplay}.`,
		],
	},
	{
		title: 'Website content',
		paragraphs: [
			'Pages on this site describe our capabilities in general terms. Examples, price ranges, timelines and estimates are illustrative until confirmed in writing for your specific project. Prices may be shown in INR or USD depending on your location; your proposal states the final price and currency.',
			'You may not misuse the site, attempt unauthorised access, interfere with its operation, or scrape it in a way that degrades service for others.',
		],
	},
	{
		title: 'Inquiries, Calendly and proposals',
		paragraphs: [
			'Submitting a contact form, booking a call, or asking for a proposal does not create a binding contract. A project begins only when both sides sign an agreed proposal, statement of work, or similar document.',
			'Information you provide should be accurate and you should have the right to share any materials, data or credentials you supply.',
		],
	},
	{
		title: 'Project agreements',
		paragraphs: [
			'Fees, milestones, deliverables, acceptance criteria, support, warranties, liability caps and payment schedules are defined in the project agreement—not on marketing pages or in email summaries alone.',
			'If there is a conflict between these public terms and a signed agreement for a paid engagement, the signed agreement prevails for that engagement.',
		],
	},
	{
		id: 'payments-and-cancellations',
		title: 'Payments and cancellations',
		paragraphs: [
			'Payment terms, invoicing currency, taxes and late-payment handling are set in your project agreement.',
			'Fees for work already delivered, time already spent, or third-party costs already incurred are not refundable. Unused future milestones or retainer periods may be cancellable only as described in your agreement.',
			'Before any paid agreement is in place, you may withdraw an inquiry at no charge. To discuss cancellation of an active engagement, contact us at ' +
				email +
				' with your project reference.',
		],
	},
	{
		title: 'Intellectual property',
		paragraphs: [
			'Unless your written agreement says otherwise, you own the bespoke deliverables created for you once fees for that deliverable are paid. We retain ownership of our pre-existing tools, templates, libraries and general know-how.',
			'Open-source and third-party components remain under their respective licences. We will flag material dependencies in project documentation where practical.',
		],
	},
	{
		title: 'Confidentiality',
		paragraphs: [
			'We treat non-public information you share about your product or business as confidential. You may request an NDA before detailed technical discussions—we offer that option on our inquiry form.',
		],
	},
	{
		title: 'Warranties and liability',
		paragraphs: [
			'The website is provided “as is” without warranties beyond those required by law. To the extent permitted by law, we are not liable for indirect or consequential losses arising from use of the site alone.',
			'For paid work, warranties, remedies and liability limits are stated in your project agreement in plain language.',
		],
	},
	{
		title: 'Acceptable use',
		paragraphs: [
			'You will not engage us for unlawful products or services, deliberate abuse of third-party systems, or work that you know would violate applicable privacy, export or security laws.',
		],
	},
	{
		title: 'Governing law',
		paragraphs: [
			`These terms are governed by the laws of ${studioLegal.governingLaw}. Courts in ${studioLegal.jurisdiction} have exclusive jurisdiction over disputes relating to these website terms, subject to mandatory consumer protections in your country if applicable.`,
		],
	},
	{
		title: 'Changes',
		paragraphs: [
			`We may update these terms. The date below shows when they were last revised. Continued use of the site after changes means you accept the updated terms for site use; existing project agreements remain governed by their own documents.`,
		],
	},
];