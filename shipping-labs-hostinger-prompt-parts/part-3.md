# PART 3 of 5 — Industries, digital transformation, and app solutions

Continue the Shipping Labs website build for https://shipping-labs.in/. Follow every rule from Part 1. Recap:

- Do **not** change the home page. Do **not** add a blog or a Products menu of invented packaged products.
- Do not invent client counts, ratings, prices, phone numbers, testimonials, or certifications. Use `[PLACEHOLDER: …]` tokens from Part 1.
- Voice: direct, calm, specific. Scope first. Code in the client’s repository.
- Trust promises: NDA on request; the client owns the IP and the repo; reply within one business day; written estimate within 48 hours of enough detail.
- Planning bands only: $10k–$25k, $25k–$50k, $50k–$100k, $100k+. When a page discusses cost, point to `/pricing` and `/app-cost-calculator`.
- One H1, unique SEO title and meta, FAQPage + Service + BreadcrumbList + Organization schema as in Part 1.
- Primary CTA: Book a consultation → `/contact`. Sticky CTA on long pages. Short or full lead form as in Part 1.
- Write unique copy. Do not clone a template paragraph across industries with only the industry name changed. Use the specifics listed for each page. 700–1,200 words of body copy per detail page (not counting the FAQ).
- Solution pages are **custom-build offers** (your brand, your rules, your code). They are not hosted SaaS products operated by Shipping Labs. Do not invent a product brand or a “use our ready-made cloud product” checkout.

## Industry page template (`/industries/{slug}`)

1. **Breadcrumb** — Home > Industries > [Industry].
2. **Hero** — unique H1, two or three sentences from the angle, CTA “Book a consultation”, secondary “See example builds” or “See related services”.
3. **Benefits** — four outcomes this industry actually cares about. No fake metrics.
4. **What we build** — the flagship system types listed in Cover / extras. Intent: help the visitor recognise their product.
5. **Regulations and constraints** — what the software must take into account. Be precise: we implement controls in software; we do not sell legal certification or licences.
6. **Integrations** — typical systems this industry already runs, and how a first version sits beside them.
7. **Where AI fits** — useful, bounded uses, plus a sentence on when a human must remain in the loop.
8. **How we deliver** — Consultation → Written scope → Build → Handover, with an industry-specific note (for example a privacy review, a field trial, or a parallel run).
9. **Example builds** — the four or five examples listed. No invented client names.
10. **Related industries, services and solutions** — from the Links list.
11. **FAQ** — 5–8 questions, always including cost and working with existing systems, plus the themes listed. FAQPage schema.
12. **Trust bar and closing CTA** with short form.

## Digital transformation page template (`/digital-transformation/{slug}`)

1. Breadcrumb — Home > Digital transformation > [Industry].
2. Hero — unique H1 and angle (paper, spreadsheets, disconnected tools → a first digital slice).
3. **What this usually looks like today** — the messy current state, in language this industry uses.
4. **A sensible first slice** — use the first-slice note. Intent: stop a boiling-the-ocean programme.
5. **What stays** — systems we typically do not rip out first (ERP, core, HIS, POS, and so on, as relevant).
6. **People and change** — training, rollout, who has to adopt the tool.
7. **How we deliver** — staged, with a written first slice and a plan for the next.
8. **Related industry page and services**.
9. **FAQ** — including cost, what not to replace first, and training.
10. Trust bar and CTA.

These pages should complement, not duplicate, the matching `/industries/{slug}` page. The industry page is “software we build for this sector”. The DX page is “how to move off the current way of working, in stages”.

## Solution page template (`/solutions/{slug}`)

1. Breadcrumb — Home > Solutions > [Solution].
2. Hero — unique H1 and angle. CTA “Book a consultation”, secondary “See must-have vs later”.
3. **Benefits** — four, including “your brand, your rules, your code”.
4. **Who uses it** — the roles (customer, provider, admin, and so on).
5. **Four example use cases**.
6. **Must-have vs later features** — use the Cover list. Intent: a launchable first version.
7. **How it can make money or be justified** — monetisation or operating-model notes, without invented revenue forecasts.
8. **Launch checklist** — from the Cover list.
9. **How we deliver** — five steps: consultation; written scope of the first slice; design; build and test; launch and handover. Optional first iteration after launch.
10. **FAQ** — always cost, code ownership, integrations, post-launch support, plus the themes listed.
11. Trust bar and CTA.

Do not offer a hosted “Shipping Labs product” alternative. If a packaged third-party tool is sometimes a better first step, you may say so honestly and still offer a custom build.


## Complete the `/industries` index

H1 already given in Part 1: “Software built around how your industry works.” List all 26 industries below, in the groups used in the Industries mega-menu (Healthcare & life; Financial; Commerce & consumer; Operations; Places & people). Each card: name, one-line promise from the angle, link. Intro of 80–120 words. CTA at the end.

## Industry pages

### `/industries/healthcare` — Healthcare
- **H1:** Healthcare software that clinicians and patients can actually use
- **Angle:** Patient apps, hospital-facing systems and operational tools, designed with privacy, access control and audit logs in the first version.
- **Cover:** Flagship types: patient apps, OPD/queue flows, lab-report delivery, home nursing coordination, pharmacy stock, chronic-care programmes. Regulations to discuss: privacy, audit trails, and — where they apply — HIPAA, India’s ABDM and DPDP (engineering support, not legal certification). Integrations: hospital or clinic systems, messaging, payments. Where AI fits: triage support, document intake, scheduling — always with a human in the loop where clinical judgement is involved.
- **Example builds:** Example builds: OPD queues; lab report delivery; home nursing coordination; pharmacy stock; chronic-care follow-up.
- **FAQs to answer:** Do you store health data; HIPAA/ABDM/DPDP (be precise, no fake certification); can you work with our existing hospital system; planning bands; offline use.
- **SEO title:** Healthcare Software Development | Shipping Labs
- **Meta description:** Patient apps, clinic systems and health operations software, with privacy, access control and audit logs in the first version. Built by Shipping Labs.
- **Internal links:** /industries/healthcare-software, /industries/telemedicine, /services/hipaa-compliance, /case-studies/healthtech-patient-portal, /solutions/telemedicine-app, /contact

### `/industries/healthcare-software` — Healthcare Software and EHR
- **H1:** Healthcare software and EHR work that respects the systems already in place
- **Angle:** HL7 v2 and FHIR-aware integration, custom EMR modules, lab-to-EMR flows, and careful migration off a legacy HIS — without pretending we are a full EHR vendor.
- **Cover:** Flagship types: custom EMR modules, lab and imaging links, record exchange, legacy HIS migration. Regulations: HIPAA, ABDM, local record-keeping rules — counsel remains the client’s. Integrations: HL7 v2, FHIR, lab and imaging systems. Where AI fits: coding assistance, document extraction, with clinician review.
- **Example builds:** Example builds: lab-to-EMR; imaging in the record; ABDM record linking where relevant; a module on top of a current HIS.
- **FAQs to answer:** Are you selling an EHR (no); FHIR and HL7 experience; data migration risk; planning bands; who hosts the records.
- **SEO title:** Healthcare EHR & EMR Software | Shipping Labs
- **Meta description:** Custom EMR modules, FHIR and HL7-aware integration, and careful HIS migration. Shipping Labs works with the systems you already have.
- **Internal links:** /industries/healthcare, /services/hipaa-compliance, /services/legacy-modernization, /contact

### `/industries/telemedicine` — Telemedicine
- **H1:** Telemedicine products with the clinical and operational pieces in the scope
- **Angle:** Video consults, e-prescriptions, follow-up and remote monitoring — designed around licensing, consent and a working operations path, not only the video tile.
- **Cover:** Flagship types: video consult, e-prescription, RPM, corporate OPD, mental-health follow-up, tele-dermatology, hub-and-spoke clinics, post-surgery follow-up. Regulations: telemedicine practice guidelines in the markets you serve; HIPAA when US patients are in scope; consent and record-keeping. Integrations: payments, pharmacy, existing EMR. Where AI fits: intake, documentation drafts, never a substitute for a clinician.
- **Example builds:** Example builds: corporate OPD; mental-health follow-up; tele-dermatology; hub-and-spoke rural clinics; post-surgery checks.
- **FAQs to answer:** Which markets; video vendors; e-prescription rules; HIPAA for US patients; planning bands; store apps.
- **SEO title:** Telemedicine App Development | Shipping Labs
- **Meta description:** Video consults, e-prescriptions, follow-up and remote monitoring, with consent and operations in the scope. Telemedicine products by Shipping Labs.
- **Internal links:** /solutions/telemedicine-app, /industries/healthcare, /services/mobile-app-development, /contact

### `/industries/fintech` — FinTech
- **H1:** Fintech products that treat money, identity and audit as first-class work
- **Angle:** Payments, lending, wallets and wealth products, with KYC, ledger thinking and the integrations a first version really needs.
- **Cover:** Flagship types: payments, lending, wallets, wealth and portfolio tools, BNPL, SME expense, invoice financing. Regulations: the client’s licences and counsel; we implement KYC hooks, audit logs and controls — we do not sell a licence. Integrations: banks, payment networks, KYC vendors, UPI where relevant. Where AI fits: risk support, document reading, support automation — with review.
- **Example builds:** Example builds: BNPL; AutoPay-style savings; SME expense; invoice financing; a portfolio analytics dashboard.
- **FAQs to answer:** Licensing (client responsibility); PCI and data; UPI or card rails; planning bands; prior work (link the analytics case, anonymised).
- **SEO title:** FinTech Software Development | Shipping Labs
- **Meta description:** Payments, lending, wallets and wealth products, with KYC hooks, audit logs and the integrations a first version really needs. Built by Shipping Labs.
- **Internal links:** /case-studies/fintech-analytics-platform, /industries/banking-financial-services, /services/custom-software-development, /contact

### `/industries/banking-financial-services` — Banking and BFSI
- **H1:** Banking and BFSI journeys that can sit beside the core system
- **Angle:** Mobile and internet banking or loan journeys that leave the core in place, with the security, roles and hosting model the institution needs — including on-premises when that is the rule.
- **Cover:** Flagship types: onboarding, loan journeys, service requests, staff tools. Regulations: the institution’s own; we implement access, audit and hosting constraints. Integrations: core, CRM, KYC, payments — via agreed interfaces. Where AI fits: service assistance, document intake, with a controlled rollout.
- **Example builds:** Example builds: a loan journey; a service-request app; a staff tool next to the core; an on-premises deployment.
- **FAQs to answer:** On-prem vs cloud; working with bank IT and security reviews; planning bands; what a first journey can include.
- **SEO title:** BFSI Software Development | Shipping Labs
- **Meta description:** Banking and BFSI journeys that leave the core system in place — onboarding, loans and service flows, with access, audit and a hosting model you can accept.
- **Internal links:** /industries/fintech, /industries/insurance, /services/enterprise-software-development, /contact

### `/industries/insurance` — Insurance
- **H1:** Insurance products for quote, bind, claim and the people in the middle
- **Angle:** Quote-and-buy, claims, agent tools and employer portals, with the document and integration work that makes a first flow usable.
- **Cover:** Flagship types: quote-and-buy, claims intake, motor self-inspection, cashless pre-auth, POS agent apps, employer group-health portals, renewal reminders. Regulations: the insurer’s; we implement audit and data controls. Integrations: policy admin, payments, KYC, WhatsApp or email. Where AI fits: document intake, photo inspection support, with adjuster review.
- **Example builds:** Example builds: motor self-inspection; cashless pre-auth; a POS agent app; an employer portal; renewal reminders.
- **FAQs to answer:** Policy admin integrations; AI in claims (with review); planning bands; agent vs customer apps.
- **SEO title:** Insurance Software Development | Shipping Labs
- **Meta description:** Quote-and-buy, claims, agent apps and employer portals, with document intake and integrations in the first useful flow. Built by Shipping Labs.
- **Internal links:** /industries/fintech, /industries/banking-financial-services, /services/ai-integration, /contact

### `/industries/retail-ecommerce` — Retail and eCommerce
- **H1:** Retail software for stores, D2C and the mess in between
- **Angle:** Store systems, D2C apps, catalogue and checkout, and the sync work with marketplaces and POS — cut into a first version a retailer can run.
- **Cover:** Flagship types: D2C apps and sites, omnichannel POS, marketplace sync, catalogue and inventory. Integrations: Shopify or a custom stack, payment, logistics, Amazon or other marketplaces where relevant. Where AI fits: search, support, merchandising suggestions — measured, not magical.
- **Example builds:** Example builds: a D2C app; POS-linked stock; marketplace sync; a store-associate tool.
- **FAQs to answer:** Shopify vs custom; marketplace sync; inventory; planning bands; international selling.
- **SEO title:** Retail & eCommerce Software | Shipping Labs
- **Meta description:** D2C sites and apps, catalogue, checkout and the sync work with POS and marketplaces. A first version a retailer can actually run.
- **Internal links:** /services/ecommerce-development, /solutions/multi-vendor-marketplace, /industries/fmcg, /contact

### `/industries/education` — Education and eLearning
- **H1:** Education products for learning, not just content upload
- **Angle:** LMS features, live class, exams, fees and parent or admin tools — custom-built around the institution or the product, with a first cohort in mind.
- **Cover:** Flagship types: LMS, live class, assessments, fees, parent or student apps, staff admin. Regulations: child data and local education rules; consent and access. Integrations: payments, video, existing SIS. Where AI fits: tutoring support, marking assistance, always with a teacher in control of high-stakes outcomes.
- **Example builds:** Example builds: a cohort LMS; fees and admissions; an exam module; a parent app.
- **FAQs to answer:** Custom vs an off-the-shelf LMS; child accounts; live video; planning bands; content ownership.
- **SEO title:** Education & eLearning Software | Shipping Labs
- **Meta description:** LMS, live class, exams, fees and parent apps — custom education software built around a first cohort, with child-data care in the scope.
- **Internal links:** /solutions/e-learning-app, /solutions/school-management-system, /industries/media-entertainment, /contact

### `/industries/logistics-supply-chain` — Logistics and Supply Chain
- **H1:** Logistics software that still works when the network is poor
- **Angle:** TMS, WMS, fleet, ePOD and route work, with offline-tolerant driver or warehouse apps and the integrations that keep finance and operations in step.
- **Cover:** Flagship types: TMS, WMS, fleet tracking, ePOD, route planning. Integrations: GPS or device vendors (device-agnostic where we can), e-way bill or e-invoicing where relevant, ERP. Where AI fits: routing suggestions, demand hints, exception flagging.
- **Example builds:** Example builds: an ePOD app; a warehouse app; route planning; a shipper portal.
- **FAQs to answer:** Offline driver apps; which GPS devices; planning bands; replacing spreadsheets first.
- **SEO title:** Logistics & Supply Chain Software | Shipping Labs
- **Meta description:** TMS, WMS, fleet, ePOD and route software, with offline-tolerant apps and ERP or finance integrations. Built for how operations actually run.
- **Internal links:** /solutions/fleet-management-system, /industries/on-demand-services, /services/mobile-app-development, /contact

### `/industries/real-estate` — Real Estate
- **H1:** Real estate products for listing, selling, renting and managing
- **Angle:** Portals, CRMs, virtual tours and tenant apps, with the lead, inventory and compliance details a first market needs.
- **Cover:** Flagship types: listing portals, agent CRMs, tenant or resident apps, virtual tours. Regulations: local listing and RERA-style rules where they apply — we implement the fields and flows, counsel advises. Integrations: payments, messaging, map providers. Where AI fits: listing copy, lead qualification, with agent review.
- **Example builds:** Example builds: a city listings portal; an agent CRM; a tenant app; a virtual-tour flow.
- **FAQs to answer:** RERA or local rules; virtual tours; portal vs CRM first; planning bands.
- **SEO title:** Real Estate Software Development | Shipping Labs
- **Meta description:** Listing portals, agent CRMs, tenant apps and virtual tours, with lead and inventory flows a first market can launch with.
- **Internal links:** /solutions/real-estate-app, /services/crm-solutions, /industries/construction, /contact

### `/industries/travel-hospitality` — Travel and Hospitality
- **H1:** Travel and hospitality software around booking, stay and operations
- **Angle:** Booking engines, property or hotel operations, and guest apps, with inventory and channel-manager realities in the scope.
- **Cover:** Flagship types: booking engines, PMS-adjacent tools, guest apps, operator tools. Integrations: channel managers, payments, GDS or PMS where the client already has them. Where AI fits: support, upsell suggestions, demand hints.
- **Example builds:** Example builds: a hotel booking engine; a guest app; an operator tool; a tour-operator flow.
- **FAQs to answer:** GDS and PMS integrations; inventory and overbooking; planning bands; a first property vs a platform.
- **SEO title:** Travel & Hospitality Software | Shipping Labs
- **Meta description:** Booking engines, guest apps and operations tools, with inventory and channel-manager realities in the first version. Built by Shipping Labs.
- **Internal links:** /solutions/hotel-booking-app, /industries/restaurants-food, /services/web-application-development, /contact

### `/industries/restaurants-food` — Restaurants and Food
- **H1:** Restaurant and food software from the QR code to the kitchen
- **Angle:** QR ordering, online orders, KDS, POS sync and delivery — as a custom build the restaurant or the brand owns.
- **Cover:** Flagship types: QR ordering, online ordering, KDS, POS sync, delivery dispatch. Integrations: POS, payments, delivery partners, store catalogue. Where AI fits: demand hints, support, menu content — not a replacement for the kitchen.
- **Example builds:** Example builds: QR dining; a branded ordering app; a kitchen display; a multi-location admin.
- **FAQs to answer:** POS integrations; delivery partners; multi-location; planning bands; who owns the customer data.
- **SEO title:** Restaurant & Food Software | Shipping Labs
- **Meta description:** QR ordering, online orders, KDS, POS sync and delivery — custom restaurant software in a repository the brand owns. Built by Shipping Labs.
- **Internal links:** /solutions/restaurant-ordering-system, /solutions/food-delivery-app, /services/mobile-app-development, /contact

### `/industries/manufacturing` — Manufacturing
- **H1:** Manufacturing software that talks to the floor and the ERP, not instead of them
- **Angle:** MES-style tools, quality, maintenance and the connections to older machines and the existing ERP — a first line or plant, not a fictional ‘Industry 4.0’ rewrite.
- **Cover:** Flagship types: production tracking, quality, maintenance, operator tools. Integrations: existing ERP (we typically do not replace it first), machines or IoT gateways, barcode. Where AI fits: quality flags, maintenance hints, with operator review.
- **Example builds:** Example builds: line tracking; a quality app; maintenance tickets; an operator tablet flow.
- **FAQs to answer:** Do you replace our ERP (usually no); older machines; planning bands; offline shop-floor use.
- **SEO title:** Manufacturing Software Development | Shipping Labs
- **Meta description:** Production, quality and maintenance tools that connect to older machines and the ERP you already have. A first line or plant, not a slogan.
- **Internal links:** /services/iot-development, /services/erp-solutions, /industries/automotive, /contact

### `/industries/automotive` — Automotive
- **H1:** Automotive software for dealers, service and the vehicle after it is sold
- **Angle:** Dealer systems, service booking, telematics-adjacent apps and used-car platforms, cut around one real network or product line.
- **Cover:** Flagship types: dealer management, service booking, customer apps, used-car platforms, telematics-adjacent experiences. Integrations: OEM or dealer systems, payments, service bays. Where AI fits: service intake, used-car condition support, with human review.
- **Example builds:** Example builds: service booking; a dealer sales tool; a used-car platform; a customer service app.
- **FAQs to answer:** Dealer groups vs a single rooftop; telematics data sources; planning bands; customer vs staff apps.
- **SEO title:** Automotive Software Development | Shipping Labs
- **Meta description:** Dealer systems, service booking, customer apps and used-car platforms, scoped around one real network or product line. Built by Shipping Labs.
- **Internal links:** /industries/electric-vehicles, /solutions/fleet-management-system, /contact

### `/industries/electric-vehicles` — Electric Vehicles
- **H1:** EV software for charging, batteries, fleets and drivers
- **Angle:** Charging management, battery or depot tools, and driver apps — built around the protocols and partners you already have, including OCPP where it applies.
- **Cover:** Flagship types: charging management, driver apps, depot charging, battery telematics, swapping operations. Integrations: chargers (OCPP where relevant), payments, fleet systems. Where AI fits: depot scheduling, anomaly flags.
- **Example builds:** Example builds: an OCPP-aware charging console; a driver app; depot scheduling; a swapping operations tool.
- **FAQs to answer:** OCPP; hardware partners; planning bands; driver app vs network operator tools.
- **SEO title:** EV Software Development | Shipping Labs
- **Meta description:** Charging management, depot tools, battery telemetry and EV driver apps, built around the charger protocols and partners you already have.
- **Internal links:** /industries/automotive, /industries/energy-utilities, /solutions/fleet-management-system, /contact

### `/industries/media-entertainment` — Media and Entertainment
- **H1:** Media products for watching, publishing and paying
- **Angle:** OTT-style experiences, CMS, subscriptions and the unglamorous work of devices, entitlements and content protection — starting with one surface that can launch.
- **Cover:** Flagship types: streaming or catch-up, editorial CMS, subscriptions, creator or catalogue tools. Integrations: payments, CDNs, identity, ads if needed. Where AI fits: cataloguing, recommendations, support — not a promise of ‘an algorithm’ without data.
- **Example builds:** Example builds: a first streaming surface; a subscription paywall; an editorial CMS; a catalogue tool.
- **FAQs to answer:** Smart TVs and devices; content protection (honest about what we can and cannot do); planning bands; rights and licensing are the client’s.
- **SEO title:** Media & Entertainment Software | Shipping Labs
- **Meta description:** Streaming experiences, CMS, subscriptions and device delivery, starting with one surface you can launch. Built by Shipping Labs.
- **Internal links:** /industries/education, /services/saas-development, /services/cms-development, /contact

### `/industries/energy-utilities` — Energy and Utilities
- **H1:** Energy and utilities software for the field, the meter and the bill
- **Angle:** Field-service apps, customer portals, solar or meter monitoring, and billing-adjacent tools — often offline-first, and careful around operational technology we should not casually touch.
- **Cover:** Flagship types: field apps, customer billing portals, solar monitoring, meter data views. Integrations: billing systems, IoT or meter data, scheduling. Where AI fits: anomaly flags, scheduling hints. Do not claim SCADA replacement; be careful and specific.
- **Example builds:** Example builds: a field inspection app; a solar monitoring portal; a customer billing view; a work-order tool.
- **FAQs to answer:** OT vs IT (we stay in the software and integration layer we can defend); offline field use; planning bands; customer vs crew apps.
- **SEO title:** Energy & Utilities Software | Shipping Labs
- **Meta description:** Field-service apps, customer portals and monitoring tools for energy and utilities, often offline-first, integrated with the billing systems you already run.
- **Internal links:** /industries/electric-vehicles, /services/iot-development, /digital-transformation/energy-utilities, /contact

### `/industries/agriculture` — Agriculture and AgriTech
- **H1:** AgriTech that works on a basic phone and in a real language
- **Angle:** Farmer or advisor apps, farm data, marketplaces and IoT where it pays for itself — designed for patchy connectivity and local languages.
- **Cover:** Flagship types: farmer apps, advisor tools, agri marketplaces, farm IoT dashboards. Integrations: weather or satellite data where useful, payments, local language content. Where AI fits: advisory support, image-based hints, with an agronomist in the loop when advice is high-stakes.
- **Example builds:** Example builds: a farmer advisory app; a local-language marketplace; a cooperative admin; a soil or weather dashboard.
- **FAQs to answer:** Offline and low-end devices; languages; planning bands; hardware placeholder.
- **SEO title:** Agriculture & AgriTech Software | Shipping Labs
- **Meta description:** Farmer apps, advisor tools, agri marketplaces and farm dashboards, designed for patchy connectivity and local languages.
- **Internal links:** /digital-transformation/agriculture, /services/iot-development, /services/mobile-app-development, /contact

### `/industries/fitness-wellness` — Fitness and Wellness
- **H1:** Fitness products for workouts, classes, wearables and memberships
- **Angle:** Training apps, class booking, wearable hooks and membership billing, with a first programme that can launch without boiling the ocean.
- **Cover:** Flagship types: workout apps, class booking, trainer tools, membership and billing, wearable sync. Integrations: payments, wearables, video. Where AI fits: programme suggestions, form hints — with care around health claims (we do not make medical claims).
- **Example builds:** Example builds: a programme app; class booking; a trainer console; membership billing.
- **FAQs to answer:** Wearables; live vs on-demand; health claims (we avoid medical claims); planning bands.
- **SEO title:** Fitness & Wellness App Development | Shipping Labs
- **Meta description:** Workout apps, class booking, wearable hooks and membership billing, with a first programme you can actually launch. Built by Shipping Labs.
- **Internal links:** /solutions/fitness-app, /services/wearable-app-development, /services/mobile-app-development, /contact

### `/industries/on-demand-services` — On-Demand Services
- **H1:** On-demand platforms for the customer, the provider and the person who runs it all
- **Angle:** Three-sided systems — customer, provider, admin — with live tracking, payouts and a first city or category, not a global ‘Uber for X’ in month one.
- **Cover:** Flagship types: home services, repairs, beauty, other visit-based work. Integrations: maps, payments, messaging, payouts. Where AI fits: dispatch hints, support.
- **Example builds:** Example builds: a home-services app; a repairs marketplace; a beauty booking flow; an admin dispatch console.
- **FAQs to answer:** How to launch in one city or category; cash vs digital; planning bands; provider onboarding.
- **SEO title:** On-Demand App Development | Shipping Labs
- **Meta description:** Customer, provider and admin apps with live tracking and payouts, scoped to a first city or category. Built by Shipping Labs.
- **Internal links:** /solutions/on-demand-services-app, /solutions/taxi-booking-app, /solutions/food-delivery-app, /contact

### `/industries/social-networking` — Social Networking
- **H1:** Social products with feeds, chat and a plan for moderation
- **Angle:** Community and social features — feeds, profiles, chat, creator tools — with moderation and safety in the first version, not left for later.
- **Cover:** Flagship types: communities, creator apps, niche networks, chat-centric products. Integrations: notifications, media, payments if tipping or subs exist. Where AI fits: moderation support, recommendations — with human oversight for safety.
- **Example builds:** Example builds: a niche community; a creator app; a chat-centric product; a moderated alumni network.
- **FAQs to answer:** Moderation in v1; scale later vs a first community; planning bands; children’s use (we will be cautious and may decline).
- **SEO title:** Social Network App Development | Shipping Labs
- **Meta description:** Feeds, chat, profiles and creator tools, with moderation and safety in the first version. Social products designed and built by Shipping Labs.
- **Internal links:** /services/mobile-app-development, /services/saas-development, /contact

### `/industries/saas` — SaaS
- **H1:** SaaS products with tenancy, billing and an admin console from the first slice
- **Angle:** Multi-tenant architecture, subscription billing, onboarding, SSO and APIs — a first plan you can charge for, with tenant isolation treated as a design problem, not a checkbox.
- **Cover:** Flagship types: B2B SaaS, usage-based products, internal platforms commercialised. Integrations: billing (Stripe or similar), email, SSO, customer systems. Where AI fits: in-product assistants, with usage cost in the scope.
- **Example builds:** Example builds: a first paid plan; usage billing; an admin console; a public API.
- **FAQs to answer:** Tenant isolation; billing; migrating from a single-tenant app; planning bands; who holds the cloud account.
- **SEO title:** SaaS Product Development | Shipping Labs
- **Meta description:** Multi-tenant SaaS with billing, onboarding, SSO and APIs. Shipping Labs scopes a first plan you can actually charge for.
- **Internal links:** /services/saas-development, /services/software-product-engineering, /hire-developers, /contact

### `/industries/fmcg` — FMCG and Distribution
- **H1:** FMCG and distribution software for the people who take the order
- **Angle:** DMS, sales-force tools, retailer apps and scheme management, including offline sales work and links to accounting systems.
- **Cover:** Flagship types: distributor management, SFA, retailer apps, scheme and claim tools. Integrations: accounting (for example Tally where relevant), ERP, payments. Where AI fits: order suggestions, scheme explanations.
- **Example builds:** Example builds: an SFA app; a retailer ordering app; scheme claims; a distributor portal.
- **FAQs to answer:** Offline sales apps; accounting sync; planning bands; a first region or channel.
- **SEO title:** FMCG & Distribution Software | Shipping Labs
- **Meta description:** Distributor management, sales-force tools, retailer apps and scheme management, including offline selling and accounting links.
- **Internal links:** /industries/retail-ecommerce, /services/advanced-inventory-management, /services/b2b-ecommerce-development, /contact

### `/industries/construction` — Construction
- **H1:** Construction software for the site, the office and the subcontractors
- **Angle:** Project tracking, site reports, materials, billing and the gap between the field and the back office — usable on a phone in the dust.
- **Cover:** Flagship types: project tracking, daily site reports, BOQ and materials, subcontractor billing. Integrations: accounting, storage of photos and drawings, messaging. Where AI fits: report drafts, photo organisation, with a project manager in control.
- **Example builds:** Example builds: daily site reports; materials tracking; subcontractor billing; a project dashboard.
- **FAQs to answer:** Offline site use; drawing mark-up; planning bands; a first project vs a portfolio.
- **SEO title:** Construction Software Development | Shipping Labs
- **Meta description:** Project tracking, site reports, materials and subcontractor billing, designed to be used on a phone on site. Built by Shipping Labs.
- **Internal links:** /industries/real-estate, /digital-transformation/construction, /services/mobile-app-development, /contact

### `/industries/consumer-electronics` — Consumer Electronics
- **H1:** Companion apps and after-sales tools for connected devices
- **Angle:** Pairing, device state, OTA support and warranty or after-sales flows — software that makes the device feel finished.
- **Cover:** Flagship types: companion apps, BLE or Wi-Fi pairing, OTA support, warranty and after-sales, device admin. Integrations: device firmware or vendor clouds, identity, support tools. Where AI fits: support, device logs, with care around safety.
- **Example builds:** Example builds: a BLE companion app; a warranty portal; an OTA status view; an after-sales tool.
- **FAQs to answer:** Hardware design (placeholder / typically not our first offer); BLE/Wi-Fi; planning bands; store apps plus device certs are the client’s hardware path.
- **SEO title:** Consumer Electronics App Development | Shipping Labs
- **Meta description:** Companion apps, pairing, OTA support and warranty flows for connected devices — the software that makes the product feel finished.
- **Internal links:** /services/iot-development, /services/wearable-app-development, /services/mobile-app-development, /contact

### `/industries/government-public-sector` — Government and Public Sector
- **H1:** Public-sector software that citizens and officials can finish using
- **Angle:** Citizen portals, field inspection, and MIS tools, designed with accessibility, audit, and the procurement and hosting constraints the client actually has.
- **Cover:** Flagship types: citizen portals, applications and appeals, field inspection, MIS dashboards. Regulations and standards to discuss: accessibility, audit, local guidelines (for example GIGW-style requirements in India where they apply), identity integrations such as DigiLocker or Aadhaar only when the client is authorised and asks for them. Where AI fits: intake and classification, with an official in the loop.
- **Example builds:** Example builds: a citizen application portal; a field inspection app; an MIS dashboard; a grievance flow.
- **FAQs to answer:** Procurement and eligibility (do not invent certifications or turnover); hosting; accessibility; planning bands; identity integrations only when authorised.
- **SEO title:** Government & Public Sector Software | Shipping Labs
- **Meta description:** Citizen portals, field inspection and MIS tools, with accessibility, audit and hosting constraints in the scope. Built carefully by Shipping Labs.
- **Internal links:** /digital-transformation/government-public-sector, /services/accessibility-testing, /services/dpdp-compliance, /contact

## Complete the `/digital-transformation` index

H1 from Part 1: “Digital transformation, shaped for your industry.” Short intro on staged first slices. Cards for all 16 pages below. Link also to `/services/digital-transformation` and `/industries`. CTA.

## Digital transformation pages

### `/digital-transformation/healthcare` — Healthcare
- **H1:** Digital transformation for clinics and health operators
- **Angle:** Replace paper files, WhatsApp groups and disconnected clinic tools with a first digital slice staff will actually use — records, appointments or patient communication — without pretending the whole hospital changes in a quarter.
- **First slice:** A first slice such as appointments and patient messaging, or lab-report delivery, with access control and audit logs, then a plan for the next system.
- **FAQs to answer:** Do you replace our HIS first (usually no); privacy and HIPAA or DPDP; planning bands; training; what happens to paper records.
- **SEO title:** Healthcare Digital Transformation | Shipping Labs
- **Meta description:** Move a clinic or health operator off paper and disconnected tools, starting with one usable slice and a plan for the next. From Shipping Labs.
- **Internal links:** /digital-transformation, /industries/healthcare, /services/digital-transformation, /how-it-works, /contact

### `/digital-transformation/banking-financial-services` — Banking and BFSI
- **H1:** Digital transformation for banking and BFSI journeys
- **Angle:** Digitise a customer or operations journey that still lives in branches, email and core-system workarounds — without a reckless core replacement.
- **First slice:** A first journey such as a loan or service request, sitting beside the core, with audit and the hosting model the institution needs.
- **FAQs to answer:** Core replacement (not the opening move); on-prem; security reviews; planning bands; change management.
- **SEO title:** BFSI Digital Transformation | Shipping Labs
- **Meta description:** Digitise a banking journey that still lives in branches, email and workarounds — beside the core system, not as a reckless replacement.
- **Internal links:** /digital-transformation, /industries/banking-financial-services, /services/digital-transformation, /how-it-works, /contact

### `/digital-transformation/insurance` — Insurance
- **H1:** Digital transformation for insurance quote, bind and claim
- **Angle:** Take a paper-heavy quote or claims path and turn it into a supervised digital flow, with documents, statuses and a human still in the loop.
- **First slice:** A first flow such as claims intake or quote-and-buy for one product line, integrated with the policy admin you already run.
- **FAQs to answer:** Policy admin stays; AI in claims; planning bands; agent adoption; documents.
- **SEO title:** Insurance Digital Transformation | Shipping Labs
- **Meta description:** Turn a paper-heavy quote or claims path into a supervised digital flow, for one product line first, next to the systems you already run.
- **Internal links:** /digital-transformation, /industries/insurance, /services/digital-transformation, /how-it-works, /contact

### `/digital-transformation/retail-ecommerce` — Retail and eCommerce
- **H1:** Digital transformation for retail operations and selling
- **Angle:** Connect the store, the warehouse and the website so stock, orders and customers are not kept in three spreadsheets.
- **First slice:** A first slice such as a D2C catalogue and checkout with stock from the store or warehouse, or a store-associate tool.
- **FAQs to answer:** Shopify vs custom; marketplace sync; planning bands; staff training; what a first shop looks like.
- **SEO title:** Retail Digital Transformation | Shipping Labs
- **Meta description:** Connect store, warehouse and website so stock and orders stop living in three spreadsheets. A first slice, then a plan. Shipping Labs.
- **Internal links:** /digital-transformation, /industries/retail-ecommerce, /services/digital-transformation, /how-it-works, /contact

### `/digital-transformation/education` — Education
- **H1:** Digital transformation for schools, institutes and learning teams
- **Angle:** Move admissions, fees, attendance or learning off registers and shared drives, one process at a time, with care for student data.
- **First slice:** A first slice such as admissions and fees, or a cohort LMS, plus staff and parent onboarding.
- **FAQs to answer:** Student data; existing SIS; planning bands; training teachers; child accounts.
- **SEO title:** Education Digital Transformation | Shipping Labs
- **Meta description:** Move admissions, fees, attendance or learning off registers and shared drives, one process at a time, with care for student data.
- **Internal links:** /digital-transformation, /industries/education, /services/digital-transformation, /how-it-works, /contact

### `/digital-transformation/logistics-supply-chain` — Logistics and Supply Chain
- **H1:** Digital transformation for logistics operations
- **Angle:** Replace paper PODs, WhatsApp dispatch and spreadsheet routes with a first operational slice that works in the field.
- **First slice:** A first slice such as ePOD and live trip status, or warehouse receiving, with an offline-tolerant app.
- **FAQs to answer:** Poor network; devices; ERP stays; planning bands; driver adoption.
- **SEO title:** Logistics Digital Transformation | Shipping Labs
- **Meta description:** Replace paper PODs, WhatsApp dispatch and spreadsheet routes with a first operational slice that still works in the field.
- **Internal links:** /digital-transformation, /industries/logistics-supply-chain, /services/digital-transformation, /how-it-works, /contact

### `/digital-transformation/real-estate` — Real Estate
- **H1:** Digital transformation for property sales and management
- **Angle:** Bring listings, leads and site visits out of spreadsheets and personal WhatsApp inboxes, so a team can still work when someone is away.
- **First slice:** A first slice such as listings and lead routing, or a tenant request tool, with the fields your market requires.
- **FAQs to answer:** Agents’ personal books of business; planning bands; local rules; what a first office looks like.
- **SEO title:** Real Estate Digital Transformation | Shipping Labs
- **Meta description:** Bring listings, leads and visits out of spreadsheets and personal inboxes, so the team can still work when someone is away.
- **Internal links:** /digital-transformation, /industries/real-estate, /services/digital-transformation, /how-it-works, /contact

### `/digital-transformation/travel-hospitality` — Travel and Hospitality
- **H1:** Digital transformation for stays, bookings and guest operations
- **Angle:** Reduce front-desk paper, scattered booking channels and back-office re-entry with a first digital slice a property can staff.
- **First slice:** A first slice such as direct booking and a simple guest app, or an operations board, with channel reality in the scope.
- **FAQs to answer:** Channel managers; planning bands; a single property first; training staff.
- **SEO title:** Hospitality Digital Transformation | Shipping Labs
- **Meta description:** Reduce front-desk paper, scattered booking channels and re-entry with a first digital slice a property can actually staff.
- **Internal links:** /digital-transformation, /industries/travel-hospitality, /services/digital-transformation, /how-it-works, /contact

### `/digital-transformation/restaurants-food` — Restaurants and Food
- **H1:** Digital transformation for restaurants and food operators
- **Angle:** Take orders, the kitchen and the till out of a patchwork of paper and apps that do not talk, starting with one location.
- **First slice:** A first slice such as QR ordering and kitchen tickets, or a simple online pickup flow, synced with the till where we can.
- **FAQs to answer:** Existing POS; one location first; planning bands; staff adoption at service time.
- **SEO title:** Restaurant Digital Transformation | Shipping Labs
- **Meta description:** Take orders, the kitchen and the till out of a patchwork of paper and apps, starting with one location. Practical restaurant digital work.
- **Internal links:** /digital-transformation, /industries/restaurants-food, /services/digital-transformation, /how-it-works, /contact

### `/digital-transformation/manufacturing` — Manufacturing
- **H1:** Digital transformation for the factory floor and the office
- **Angle:** Give a line or a plant a digital record of production, quality or maintenance, connected to the ERP you already have.
- **First slice:** A first slice such as production counts and downtime, or maintenance tickets, on a tablet that works beside the machine.
- **FAQs to answer:** ERP stays; older machines; planning bands; shop-floor connectivity; training.
- **SEO title:** Manufacturing Digital Transformation | Shipping Labs
- **Meta description:** Give a line or a plant a digital record of production, quality or maintenance, connected to the ERP you already have — not a slogan rewrite.
- **Internal links:** /digital-transformation, /industries/manufacturing, /services/digital-transformation, /how-it-works, /contact

### `/digital-transformation/automotive` — Automotive
- **H1:** Digital transformation for dealers and service operations
- **Angle:** Move service booking, job cards and customer updates off paper and shared inboxes, for a rooftop or a small dealer group.
- **First slice:** A first slice such as service booking and job-card status, with customer notifications and a workshop view.
- **FAQs to answer:** Existing dealer systems; planning bands; workshop adoption; a single rooftop first.
- **SEO title:** Automotive Digital Transformation | Shipping Labs
- **Meta description:** Move service booking, job cards and customer updates off paper and shared inboxes, for one rooftop or a small dealer group first.
- **Internal links:** /digital-transformation, /industries/automotive, /services/digital-transformation, /how-it-works, /contact

### `/digital-transformation/energy-utilities` — Energy and Utilities
- **H1:** Digital transformation for field crews and customer operations
- **Angle:** Replace paper job sheets and after-the-fact billing queries with a first digital slice for crews or customers, without casually touching operational technology we should not.
- **First slice:** A first slice such as a field job app or a customer usage and billing view, with offline use where needed.
- **FAQs to answer:** OT vs IT; offline field work; planning bands; union or crew adoption; safety.
- **SEO title:** Energy Digital Transformation | Shipping Labs
- **Meta description:** Replace paper job sheets and after-the-fact billing queries with a first digital slice for crews or customers. Careful around operational technology.
- **Internal links:** /digital-transformation, /industries/energy-utilities, /services/digital-transformation, /how-it-works, /contact

### `/digital-transformation/agriculture` — Agriculture
- **H1:** Digital transformation for agri businesses and cooperatives
- **Angle:** Move farmer records, advisory and procurement off notebooks and seasonal spreadsheets, in the language and connectivity people actually have.
- **First slice:** A first slice such as farmer records and payments, or a simple advisory and weather view, designed for low-end phones.
- **FAQs to answer:** Connectivity; languages; planning bands; who holds farmer data; a first cooperative or region.
- **SEO title:** Agriculture Digital Transformation | Shipping Labs
- **Meta description:** Move farmer records, advisory and procurement off notebooks and seasonal spreadsheets, in the language and connectivity people actually have.
- **Internal links:** /digital-transformation, /industries/agriculture, /services/digital-transformation, /how-it-works, /contact

### `/digital-transformation/media-entertainment` — Media and Entertainment
- **H1:** Digital transformation for publishing and viewing
- **Angle:** Bring catalogues, entitlements and publishing off scattered drives and manual schedules, starting with one audience surface.
- **First slice:** A first slice such as a catalogue and a single viewing or reading surface, with a way to publish without a developer every time.
- **FAQs to answer:** Rights and licensing (client’s); planning bands; existing CMS; one surface first.
- **SEO title:** Media Digital Transformation | Shipping Labs
- **Meta description:** Bring catalogues, entitlements and publishing off scattered drives and manual schedules, starting with one audience surface.
- **Internal links:** /digital-transformation, /industries/media-entertainment, /services/digital-transformation, /how-it-works, /contact

### `/digital-transformation/construction` — Construction
- **H1:** Digital transformation for site and office work
- **Angle:** Replace paper site diaries, photo dumps and spreadsheet billing with a first slice a site engineer will use on a phone.
- **First slice:** A first slice such as daily reports and photo logs, or materials receipts, with offline use and a simple office dashboard.
- **FAQs to answer:** Offline sites; planning bands; subcontractor adoption; a first project.
- **SEO title:** Construction Digital Transformation | Shipping Labs
- **Meta description:** Replace paper site diaries, photo dumps and spreadsheet billing with a first slice a site engineer will use on a phone. From Shipping Labs.
- **Internal links:** /digital-transformation, /industries/construction, /services/digital-transformation, /how-it-works, /contact

### `/digital-transformation/government-public-sector` — Government and Public Sector
- **H1:** Digital transformation for citizen and official work
- **Angle:** Move an application, an inspection or a report off counters and paper files, with accessibility, audit and the hosting rules the body actually has.
- **First slice:** A first slice such as a citizen application and status tracking, or a field inspection app, with an audit trail.
- **FAQs to answer:** Procurement and eligibility (no invented credentials); accessibility; planning bands; identity integrations only when authorised; change for officials and citizens.
- **SEO title:** Public Sector Digital Transformation | Shipping Labs
- **Meta description:** Move an application, inspection or report off counters and paper files, with accessibility, audit and the hosting rules the body actually has.
- **Internal links:** /digital-transformation, /industries/government-public-sector, /services/digital-transformation, /how-it-works, /contact

## Complete the `/solutions` index

H1 from Part 1: “App solutions you can make your own.” Intro: customisable starting platforms, not hosted products we operate; your brand, your rules, your code. Group cards into **On-demand and commerce** and **Business platforms**. CTA.

## Solution pages

### Group: On-demand and commerce

#### `/solutions/food-delivery-app` — Food Delivery App
- **H1:** A food delivery platform under your brand, in a repository you own
- **Angle:** Customer, restaurant and rider apps plus admin — a first city launch, not a clone of a global network in month one.
- **Cover (must-have vs later, monetisation, launch checklist):** Must-have vs later: must-have — accounts, restaurant menus, cart, payments, order status, rider assignment, basic admin; later — subscriptions, ads, advanced routing, multi-country. Monetisation: delivery fee, commission, subscriptions. Launch checklist: one city, a restaurant set, rider ops, payments, support.
- **FAQs to answer:** Cost and planning bands; who owns the code; delivery-partner integrations; how long a first city takes; post-launch support.
- **SEO title:** Food Delivery App Development | Shipping Labs
- **Meta description:** Customer, restaurant and rider apps plus admin, under your brand, with a first-city scope. Your rules, your code. Built by Shipping Labs.
- **Internal links:** /solutions/grocery-delivery-app, /solutions/restaurant-ordering-system, /industries/restaurants-food, /app-cost-calculator, /contact

#### `/solutions/grocery-delivery-app` — Grocery Delivery App
- **H1:** Grocery and quick-commerce ordering with live inventory in the scope
- **Angle:** Customer app, picker or store app, rider app and an inventory-aware admin — including slots, substitutions and the ugly cases when an item is gone.
- **Cover (must-have vs later, monetisation, launch checklist):** Must-have: catalogue, slots or quick delivery promise you can keep, payments, substitutions, picker flow, rider flow, inventory. Later: dark-store network tooling, ads, membership. Monetisation: delivery fees, membership, margins. Launch checklist: one dark store or one supermarket, substitution rules, SLAs you can staff.
- **FAQs to answer:** Slot booking vs quick commerce; live inventory; planning bands; code ownership; integrations.
- **SEO title:** Grocery Delivery App Development | Shipping Labs
- **Meta description:** Grocery apps with slot booking, substitutions, picker and rider flows, and inventory-aware admin. A first store or dark store, built by Shipping Labs.
- **Internal links:** /solutions/food-delivery-app, /industries/retail-ecommerce, /services/advanced-inventory-management, /contact

#### `/solutions/taxi-booking-app` — Taxi Booking App
- **H1:** A taxi or private-hire app you can operate in one city first
- **Angle:** Rider and driver apps, a fare engine, dispatch, live tracking and cash plus digital payments — for a owned fleet, partner drivers, or both.
- **Cover (must-have vs later, monetisation, launch checklist):** Must-have: booking, tracking, fares, dispatch, payments, basic safety features, admin. Later: surge sophistication, rentals, intercity, ads. Monetisation: commission, fleet margin, priority fees. Launch checklist: licensing is the client’s, a driver set, a service area, support.
- **FAQs to answer:** Owned cars vs partners; cash; surge; planning bands; maps costs; code ownership.
- **SEO title:** Taxi Booking App Development | Shipping Labs
- **Meta description:** Rider and driver apps with live tracking, fares, dispatch and payments, scoped to a first city. Built for a fleet you can actually operate.
- **Internal links:** /solutions/on-demand-services-app, /solutions/fleet-management-system, /industries/on-demand-services, /contact

#### `/solutions/on-demand-services-app` — On-Demand Services App
- **H1:** An on-demand services app for visits, jobs and payouts
- **Angle:** Home services, repairs, beauty and similar visit-based work: customer, provider and admin, with scheduling, tracking and payouts.
- **Cover (must-have vs later, monetisation, launch checklist):** Must-have: categories, booking or instant job, provider profile, tracking or slot, payments, payouts, admin. Later: packages, subscriptions, advanced matching. Monetisation: commission, listing fees, packages. Launch checklist: one category and city, provider vetting, support.
- **FAQs to answer:** Instant vs slotted; cash vs digital; planning bands; provider onboarding; code ownership.
- **SEO title:** On-Demand Services App | Shipping Labs
- **Meta description:** Customer, provider and admin apps for home services, repairs or beauty — booking, tracking and payouts, scoped to a first category and city.
- **Internal links:** /solutions/taxi-booking-app, /industries/on-demand-services, /services/marketplace-development, /contact

#### `/solutions/multi-vendor-marketplace` — Multi-Vendor Marketplace
- **H1:** A multi-vendor marketplace with commissions and split payments
- **Angle:** Buyer and seller experiences, catalogue, search, commissions, split payments, shipping hooks and a fair admin — a first category you can fill.
- **Cover (must-have vs later, monetisation, launch checklist):** Must-have: seller onboarding, listings, search, checkout, commissions, split payments, order states, admin. Later: ads, fulfilment network, sophisticated trust scoring. Monetisation: commission, ads, subscriptions. Launch checklist: a seller set, payment splitting, policies, support.
- **FAQs to answer:** Payment splitting; taking a cut; planning bands; code ownership; shipping integrations.
- **SEO title:** Multi-Vendor Marketplace Development | Shipping Labs
- **Meta description:** Seller panels, catalogue, search, commissions and split payments — a marketplace in a first category, with code you own.
- **Internal links:** /services/marketplace-development, /services/ecommerce-development, /industries/retail-ecommerce, /contact

#### `/solutions/hotel-booking-app` — Hotel Booking App
- **H1:** A hotel booking product with inventory you can trust
- **Angle:** Booking engine, room or property inventory, payments, a guest app or site, and channel-manager sync when the property already sells elsewhere.
- **Cover (must-have vs later, monetisation, launch checklist):** Must-have: inventory, rates, booking, payments, confirmations, admin. Later: loyalty, upsells, advanced channel mix. Monetisation: margin, commission, or a property-owned direct channel. Launch checklist: one property or a small group, rate honesty, channel sync if needed.
- **FAQs to answer:** Channel managers; overbooking; planning bands; PMS integrations; code ownership.
- **SEO title:** Hotel Booking App Development | Shipping Labs
- **Meta description:** A booking engine, inventory, payments and guest experience, with channel-manager sync when you already sell elsewhere. Built by Shipping Labs.
- **Internal links:** /industries/travel-hospitality, /solutions/restaurant-ordering-system, /services/web-application-development, /contact

#### `/solutions/restaurant-ordering-system` — Restaurant Ordering System
- **H1:** Restaurant ordering: QR, online, kitchen and POS, as software you own
- **Angle:** A custom ordering system for dining in, pickup or delivery — menus, kitchen display, payments and POS sync — under the restaurant’s brand.
- **Cover (must-have vs later, monetisation, launch checklist):** Must-have: menu, QR or app ordering, payments, kitchen tickets, basic admin. Later: loyalty, advanced KDS, franchise tooling. Monetisation: for a restaurant group, this is usually an owned channel, not a commission product. Launch checklist: one location, menu accuracy, kitchen operations.
- **FAQs to answer:** POS sync; delivery; multi-location; planning bands; code ownership; what a first location includes.
- **SEO title:** Restaurant Ordering System | Shipping Labs
- **Meta description:** QR ordering, online orders, kitchen display and POS sync — a restaurant ordering system under your brand, in a repository you own.
- **Internal links:** /solutions/food-delivery-app, /industries/restaurants-food, /services/mobile-app-development, /contact

### Group: Business platforms

#### `/solutions/telemedicine-app` — Telemedicine App
- **H1:** A telemedicine app with consults, records and a path to operate
- **Angle:** Patients, clinicians and admin: video, scheduling, e-prescription hooks, payments and records — for a first clinic network or programme.
- **Cover (must-have vs later, monetisation, launch checklist):** Must-have: accounts, scheduling, video, notes, payments, basic records, admin. Later: RPM device hooks, multi-speciality marketplaces. Monetisation: consult fees, subscriptions, B2B programmes. Launch checklist: licensing is the client’s, consent, a clinician roster, a support path.
- **FAQs to answer:** Video vendors; e-prescriptions; HIPAA or local rules; planning bands; code ownership.
- **SEO title:** Telemedicine App Development | Shipping Labs
- **Meta description:** Patient, clinician and admin apps for video consults, scheduling, notes and payments, with consent and operations in the first version.
- **Internal links:** /industries/telemedicine, /industries/healthcare, /services/hipaa-compliance, /contact

#### `/solutions/e-learning-app` — eLearning App
- **H1:** An eLearning product for a real first cohort
- **Angle:** Courses, live or recorded lessons, progress, assessments and payments — built as a product the organisation owns, not a fragile template.
- **Cover (must-have vs later, monetisation, launch checklist):** Must-have: catalogue, player, progress, a first assessment type, accounts, admin, payments if you charge. Later: adaptive paths, marketplaces, heavy social. Monetisation: seats, courses, subscriptions. Launch checklist: a first cohort and content set, teachers or authors, support.
- **FAQs to answer:** Live vs recorded; content ownership; child accounts; planning bands; code ownership.
- **SEO title:** eLearning App Development | Shipping Labs
- **Meta description:** Courses, live or recorded lessons, progress, assessments and payments — an eLearning product for a first cohort, with code you own.
- **Internal links:** /solutions/school-management-system, /industries/education, /services/saas-development, /contact

#### `/solutions/school-management-system` — School Management System
- **H1:** A school system for admissions, fees, attendance and parents
- **Angle:** The operational spine of a school or a small group: admissions, fees, attendance, exams, transport and a parent app — launched one school at a time.
- **Cover (must-have vs later, monetisation, launch checklist):** Must-have: student records, attendance, fees, a parent communication path, staff admin. Later: transport, detailed exams, analytics, multi-campus. Monetisation: usually licensed to the institution. Launch checklist: one school, data migration, staff training, parent onboarding.
- **FAQs to answer:** Existing SIS; parent app; planning bands; data of minors; code ownership.
- **SEO title:** School Management System | Shipping Labs
- **Meta description:** Admissions, fees, attendance, exams, transport and a parent app — a school system launched with one institution first, and code the school owns.
- **Internal links:** /solutions/e-learning-app, /industries/education, /services/custom-software-development, /contact

#### `/solutions/fitness-app` — Fitness App
- **H1:** A fitness app with a programme, not only a stopwatch
- **Angle:** Workouts, classes, trainers, memberships and wearable hooks — a first programme your members can finish.
- **Cover (must-have vs later, monetisation, launch checklist):** Must-have: programmes or classes, accounts, a player or session flow, membership billing, admin. Later: social, heavy wearables, AI coaching. Monetisation: memberships, courses, trainer cuts. Launch checklist: a content or trainer set, billing, a support path. No medical claims.
- **FAQs to answer:** Wearables; live classes; planning bands; health claims (we avoid medical claims); code ownership.
- **SEO title:** Fitness App Development | Shipping Labs
- **Meta description:** Workouts, class booking, trainers and membership billing, with a first programme members can finish. Built by Shipping Labs. No medical claims.
- **Internal links:** /industries/fitness-wellness, /services/wearable-app-development, /services/mobile-app-development, /contact

#### `/solutions/real-estate-app` — Real Estate App
- **H1:** A real estate app for listings, leads and the next step
- **Angle:** Search, listings, enquiries, agent tools and, if needed, a tenant or owner path — for one market, with the fields that market requires.
- **Cover (must-have vs later, monetisation, launch checklist):** Must-have: listings, search and filters, enquiries, agent follow-up, admin. Later: virtual tours at scale, transactions, advanced CRM. Monetisation: agent seats, featured listings, portal ads, or an owner-operator tool. Launch checklist: a listing set, lead routing, local compliance fields.
- **FAQs to answer:** Portal vs agent CRM; virtual tours; planning bands; local rules; code ownership.
- **SEO title:** Real Estate App Development | Shipping Labs
- **Meta description:** Listings, search, enquiries and agent tools for one market, with the fields that market requires. A real estate product you own.
- **Internal links:** /industries/real-estate, /services/crm-solutions, /contact

#### `/solutions/fleet-management-system` — Fleet Management System
- **H1:** Fleet software for trips, vehicles, drivers and maintenance
- **Angle:** GPS-aware fleet operations: trips, fuel or energy, maintenance and a driver app — device-agnostic where we can, starting with a fleet you already run.
- **Cover (must-have vs later, monetisation, launch checklist):** Must-have: vehicle and driver records, trip tracking, a live map, basic alerts, a driver app, admin. Later: advanced fuel, sophisticated routing, customer portals. Monetisation: usually an internal tool or a B2B SaaS. Launch checklist: a device or phone-GPS decision, a first depot, driver onboarding.
- **FAQs to answer:** Device vendors; phone GPS vs hardware; planning bands; offline; code ownership.
- **SEO title:** Fleet Management System | Shipping Labs
- **Meta description:** Trips, live tracking, driver apps and maintenance for a fleet you already run — device-agnostic where we can, with software you own.
- **Internal links:** /industries/logistics-supply-chain, /industries/electric-vehicles, /services/iot-development, /contact

#### `/solutions/hrms-software` — HRMS and Payroll
- **H1:** HRMS and payroll with the statutory details in the scope
- **Angle:** Attendance, leave, salary and employee self-service, including Indian statutory items such as PF and ESI when the client needs them — or the equivalent in other markets.
- **Cover (must-have vs later, monetisation, launch checklist):** Must-have: employee records, attendance or leave, a payroll first cut, self-service, admin. Later: recruiting, performance, advanced analytics. Monetisation: usually licensed per employee or as an owned system. Launch checklist: a first legal entity, statutory review with the client’s accountant, a parallel payroll run.
- **FAQs to answer:** Statutory compliance (accountant remains responsible); countries; planning bands; code ownership; existing attendance hardware.
- **SEO title:** HRMS & Payroll Software | Shipping Labs
- **Meta description:** Attendance, leave, payroll and employee self-service, including Indian statutory items when you need them. An HRMS in a repository you own.
- **Internal links:** /services/custom-software-development, /solutions/crm-software, /contact

#### `/solutions/crm-software` — Custom CRM Software
- **H1:** A CRM modelled on your pipeline, with no per-user surprise if you own it
- **Angle:** A custom CRM when packaged tools fight the process: the data model, automations, integrations and the idea that you can own the system.
- **Cover (must-have vs later, monetisation, launch checklist):** Must-have: contacts and accounts, a pipeline, activities, a first automation set, permissions, admin, a key integration (email or billing). Later: full customer platform, heavy AI. Monetisation: you own it, so the cost is the build and maintenance, not a swelling seat invoice — say this carefully, without bashing tools that do fit. Launch checklist: pipeline truth, data migration, staff training.
- **FAQs to answer:** Vs Salesforce or HubSpot; data migration; planning bands; code ownership; per-user fees.
- **SEO title:** Custom CRM Software | Shipping Labs
- **Meta description:** A CRM modelled on your pipeline, automations and integrations, in a repository you own — when a packaged tool is fighting the process.
- **Internal links:** /services/crm-solutions, /services/salesforce-services, /services/custom-software-development, /contact

#### `/solutions/ai-voice-agent-solution` — AI Voice Agent Solution
- **H1:** An AI voice agent for a narrow job it can actually finish
- **Angle:** Inbound or outbound voice that qualifies, schedules or answers a defined set of questions, with a handoff to a person and a log of every call. Start with one use case.
- **Cover (must-have vs later, monetisation, launch checklist):** Must-have: a narrow script and outcome, telephony hook, handoff, logging, a review queue, basic analytics. Later: many intents, deep system write-backs. Monetisation: typically a product feature or a service line. Launch checklist: one use case, measurement, a human fallback, cost per minute in the scope.
- **FAQs to answer:** Languages; telephony; accuracy; cost per minute; planning bands; when not to use voice AI.
- **SEO title:** AI Voice Agent Solution | Shipping Labs
- **Meta description:** Voice agents that qualify, schedule or answer a defined set of questions, with a human handoff and a log of every call. One use case first.
- **Internal links:** /services/ai-agent-development, /services/ai-chatbot-development, /calculators/ai-roi-calculator, /contact

#### `/solutions/whatsapp-automation-solution` — WhatsApp Automation Solution
- **H1:** WhatsApp automation that stays within the rules and hands off cleanly
- **Angle:** Notifications, alerts and conversational flows on WhatsApp, connected to your systems, with templates, opt-in and a path to a human.
- **Cover (must-have vs later, monetisation, launch checklist):** Must-have: a first set of template or session flows, opt-in, a connection to one system (orders, leads or support), handoff, logs. Later: rich agent tooling, many workflows. Monetisation: usually an owned channel. Launch checklist: business account, template approval, opt-in, support hours.
- **FAQs to answer:** WhatsApp policies and template approval (Meta’s rules apply; we do not bypass them); planning bands; code ownership; human handoff.
- **SEO title:** WhatsApp Automation | Shipping Labs
- **Meta description:** WhatsApp notifications and conversational flows, with templates, opt-in, system integration and a human handoff. Built inside the platform rules.
- **Internal links:** /services/ai-chatbot-development, /services/workflow-automation, /contact

## Part 3 checklist

When this part is done: `/industries` lists all 26 industries; each industry page is unique and comprehensive; `/digital-transformation` lists all 16 DX pages, each complementary to its industry page; `/solutions` lists all 17 solutions as custom-build offers; mega-menus match. Do not change the home page. Do not add a blog.

End of Part 3. Continue with Part 4 for hire-developer pages and technology pages.
