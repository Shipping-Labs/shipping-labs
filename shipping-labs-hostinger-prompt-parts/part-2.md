# PART 2 of 5 — Service pages

Continue the Shipping Labs website build for https://shipping-labs.in/. Follow every rule from Part 1. Recap of the rules that matter most here:

- Do **not** change the home page at `/`.
- Do **not** add a blog or a Products menu.
- Do not invent client counts, ratings, prices, phone numbers, or testimonials. Use `[PLACEHOLDER: …]` tokens from Part 1 for unconfirmed facts.
- Keep existing URLs for `/services`, `/how-it-works`, `/pricing` and `/contact`.
- Voice: direct, calm, specific, founder-to-founder. Scope first. Code in the client’s repository. Consultation before a quote. Written scope before a build.
- Trust promises to repeat near CTAs: NDA on request; the client owns the IP and the repo; reply within one business day; written estimate within 48 hours of enough detail.
- Planning bands only: $10k–$25k, $25k–$50k, $50k–$100k, $100k+. No invented package prices.
- One H1 per page. Unique SEO title and meta description. FAQPage, Service, BreadcrumbList and Organization schema as in Part 1.
- Every page uses the service template below, plus the unique specifics listed for that page. Do not clone the same paragraphs across pages with only the service name changed.
- Primary CTA on every page: Book a consultation → `/contact`. Sticky CTA on long pages. Short or full lead form as specified in Part 1.
- Currency in USD. Do not position the studio as a cheap offshore body shop.

## Service page template (use on every `/services/{slug}` page)

For each section: name, content, intent, and CTAs or forms.

1. **Breadcrumb** — Home > Services > [Service name]. Intent: orientation and SEO. BreadcrumbList schema.
2. **Hero** — the unique H1, two or three sentences of promise (use the angle plus a concrete outcome), primary button “Book a consultation” → `/contact`, secondary button “What’s included” that jumps to the parts list, or “See planning bands” → `/pricing` when the page discusses cost. Intent: confirm this is the right page in five seconds.
3. **What’s included / parts list** — 5–8 concrete parts of the service (use the “Cover” list, expanded into short labels and one-line explanations). Intent: make scope tangible.
4. **Definition** — a short, plain-English definition of the service and who it is for. Include the primary search phrase naturally. Intent: SEO and clarity.
5. **At a glance** — four benefits, each with a four-to-eight word title and one sentence. Intent: scannable value. Do not use fake metrics.
6. **Capabilities** — numbered capabilities or sub-offers (typically 5–8). Link to closely related service, industry, solution or technology pages where it helps. Intent: depth and internal linking.
7. **What you get** — a deliverables list or table (documents, code, environments, tests, documentation, handover). Intent: reduce ambiguity about what “done” means.
8. **How we deliver** — stages mapped to Consultation → Written scope → Build → Handover, plus any service-specific stages (for example a data audit on AI pages, a design sprint on UI/UX pages, a hardening pass on security pages). Intent: process trust.
9. **Example use cases** — four situations a founder or operator would recognise. Intent: self-identification. Draw from the unique specifics; do not invent named clients.
10. **Stack and methods** — tools and approaches actually used for this work. Prefer the confirmed stack from Part 1 where it fits; you may name other widely used tools that appear in the specifics. Do not claim official partnership or certification badges.
11. **Related services** — 4–6 links from the “Links” list, plus the parent `/services` cluster.
12. **FAQ** — 5–8 questions. Always include one cost question that points at `/pricing` and, where useful, a calculator, and states that a written scope is the real quote. Always include a question about ownership (they own the code and IP for paid work). Cover the FAQ themes listed for the page. Intent: objections and long-tail search. FAQPage schema.
13. **Trust bar** — NDA; IP and repo ownership; one-business-day reply; 48-hour estimate.
14. **Closing CTA** — a specific invitation for this service, short form (Name, Email, Short message) or a button to the full form on `/contact`, plus the trust bar and the privacy sentence.

Write 700–1,200 words of unique body copy per service page (not counting the FAQ). That is comprehensive, not thin.

## The 10 clusters (for `/services` and the Services mega-menu)

Use these exact groupings and slugs. Cluster labels can jump to anchors on `/services`.

### Cluster: AI and Data (`/services#ai-and-data`)

Mega-menu group label: **AI and Data**. List every page below in the Services mega-menu under this group.

#### `/services/ai-development` — AI Development
- **H1:** Custom AI that reaches production, not just a demo
- **Angle:** Build AI features and systems that sit inside a real product, with a measured job to do and a cost you can live with.
- **Cover:** Problem framing and success metric; data and privacy audit; prototype on real data; production build; monitoring for quality and cost per request; iteration after launch.
- **FAQs to answer:** When is custom AI worth it vs a third-party tool; how you handle data privacy; what ‘production’ means; typical planning bands; who owns the models, prompts and code.
- **SEO title:** Custom AI Development | Shipping Labs
- **Meta description:** Ship production AI features — not just a demo. Shipping Labs scopes the use case, build, quality checks and running cost before we write the first model call.
- **Internal links:** /services/generative-ai-development, /services/ai-integration, /services/rag-development, /services/ai-consulting, /calculators/ai-roi-calculator, /contact, /services

#### `/services/generative-ai-development` — Generative AI Development
- **H1:** Generative AI features that stay useful after week one
- **Angle:** Text, image and document generation wired into a workflow, with guardrails, evaluation and a clear cost per request.
- **Cover:** Use-case selection; prompt and tool design; evaluation set; safety and brand guardrails; product UI for generation and review; usage and cost monitoring.
- **FAQs to answer:** Hallucinations and how you limit them; cost per request; when to use an API vs a self-hosted model; who owns prompts and fine-tunes; how you measure quality.
- **SEO title:** Generative AI Development | Shipping Labs
- **Meta description:** Add generative AI to your product with guardrails, evaluation and a clear cost per request. Scoped in writing, then built by Shipping Labs.
- **Internal links:** /services/llm-development, /services/ai-development, /services/ai-agent-development, /case-studies/ai-document-intelligence, /contact, /services

#### `/services/ai-agent-development` — Custom AI Agent Development
- **H1:** AI agents that complete real work in your tools
- **Angle:** Agents that use the client’s systems, follow the client’s rules, and leave a log of every step — not an open-ended chatbot.
- **Cover:** Task and tool inventory; permission and policy design; agent orchestration; human approval steps; logging and replay; evaluation on real tickets or jobs; production rollout.
- **FAQs to answer:** How this differs from a chatbot; how you stop an agent doing the wrong thing; which tools it can call; cost in production; a sensible first agent to try.
- **SEO title:** AI Agent Development | Shipping Labs
- **Meta description:** Build AI agents that use your tools, follow your rules and log every step. Shipping Labs scopes a first agent you can supervise and measure.
- **Internal links:** /services/ai-chatbot-development, /services/workflow-automation, /services/generative-ai-development, /calculators/ai-roi-calculator, /solutions/ai-voice-agent-solution, /contact, /services

#### `/services/ai-chatbot-development` — AI Chatbot Development
- **H1:** Chatbots that resolve questions and capture the right leads
- **Angle:** Bots for websites, apps and WhatsApp that answer from approved content, hand off to a person, and record what happened.
- **Cover:** Channel choice (web, in-app, WhatsApp); knowledge source and permissions; conversation design; handoff to a human; lead capture and CRM connection; analytics.
- **FAQs to answer:** Bot vs agent; languages you support; what happens when the bot is unsure; WhatsApp or web first; ongoing content updates; planning bands.
- **SEO title:** AI Chatbot Development | Shipping Labs
- **Meta description:** Website, app and WhatsApp chatbots that answer from your content, hand off to a person, and capture leads. Scoped and built by Shipping Labs.
- **Internal links:** /services/ai-agent-development, /services/rag-development, /services/nlp-development, /solutions/whatsapp-automation-solution, /contact, /services

#### `/services/llm-development` — LLM Development
- **H1:** LLM applications designed around quality and cost
- **Angle:** Application work around large language models: retrieval, tools, evaluation, routing and the product experience that makes them usable.
- **Cover:** Model selection; context and retrieval design; tool use; evaluation harness; latency and cost budgets; fallbacks; observability.
- **FAQs to answer:** Which model to start with; open-source vs hosted; fine-tuning vs RAG; how you estimate monthly model cost; IP of prompts and fine-tunes.
- **SEO title:** LLM Development | Shipping Labs
- **Meta description:** Design and build LLM applications with retrieval, evaluation and a cost budget. Shipping Labs turns a model into a feature you can run.
- **Internal links:** /services/rag-development, /services/generative-ai-development, /services/ai-development, /contact, /services

#### `/services/rag-development` — RAG Development
- **H1:** Answers from your documents, with citations and permissions
- **Angle:** Retrieval-augmented generation that respects access control, cites sources, and is measured against a real accuracy bar.
- **Cover:** Corpus and access audit; chunking and metadata; retrieval design; citation UX; evaluation set; permission-aware answering; ongoing index updates.
- **FAQs to answer:** What data is needed; can it respect user permissions; how accurate it will be; how you refresh the index; typical first use cases; planning bands.
- **SEO title:** RAG Development | Shipping Labs
- **Meta description:** Build RAG systems that answer from your documents with citations, permissions and a measured accuracy bar. See our document-intelligence work.
- **Internal links:** /case-studies/ai-document-intelligence, /services/llm-development, /services/ai-development, /contact, /services

#### `/services/ai-consulting` — AI Consulting
- **H1:** A costed AI roadmap, before you commit to a build
- **Angle:** Choose the right use cases, check the data, and leave with a written plan and a recommended first build — not a slide deck for its own sake.
- **Cover:** Opportunity workshop; data and feasibility assessment; build vs buy; risk and compliance notes; recommended first pilot; costed roadmap; success metrics.
- **FAQs to answer:** How long a consulting engagement takes; what you receive; whether you also build the pilot; what if the advice is not to use AI yet; planning bands.
- **SEO title:** AI Consulting | Shipping Labs
- **Meta description:** Get a costed AI roadmap: use cases, data readiness, build-vs-buy and a first pilot. Shipping Labs replies in one business day.
- **Internal links:** /services/ai-development, /services/technology-consulting, /calculators/ai-roi-calculator, /services/product-discovery, /contact, /services

#### `/services/ai-integration` — AI Integration
- **H1:** Add AI to the systems you already run
- **Angle:** Wire LLMs, prediction or automation into an existing CRM, ERP, app or workflow, with a clear interface and a rollback plan.
- **Cover:** System and API review; integration design; identity and permissions; production wiring; monitoring; staff training notes; rollback plan.
- **FAQs to answer:** Can you work with our current CRM or ERP; downtime; who maintains the integration; data residency; cost of the first integration.
- **SEO title:** AI Integration Services | Shipping Labs
- **Meta description:** Add LLMs, prediction or automation to your existing CRM, ERP or product. Shipping Labs scopes the interface, permissions and running cost first.
- **Internal links:** /services/ai-development, /services/workflow-automation, /services/backend-api-development, /contact, /services

#### `/services/machine-learning-development` — Machine Learning Development
- **H1:** Machine learning models that a product can actually run
- **Angle:** Prediction, ranking and classification work with a defined metric, a path to production, and a plan for drift.
- **Cover:** Problem and metric; data assessment; baseline model; validation; production inference; monitoring for drift; retraining plan.
- **FAQs to answer:** When ML is a better fit than an LLM; data volume needed; how long a first model takes; who owns the model; planning bands.
- **SEO title:** Machine Learning Development | Shipping Labs
- **Meta description:** Custom machine learning for prediction, ranking and classification — from a defined metric to production monitoring. Built by Shipping Labs.
- **Internal links:** /services/mlops-services, /services/data-engineering, /services/ai-development, /contact, /services

#### `/services/nlp-development` — NLP Development
- **H1:** Language features that understand your domain
- **Angle:** Classification, entity extraction, sentiment, search and speech features for English and, where needed, Indian languages.
- **Cover:** Corpus review; labelling plan; model or LLM approach; evaluation; language coverage; product integration; ongoing quality checks.
- **FAQs to answer:** Languages supported; accuracy expectations; speech vs text; when to use classic NLP vs an LLM; privacy of transcripts; cost.
- **SEO title:** NLP Development | Shipping Labs
- **Meta description:** Build NLP features for classification, extraction, sentiment, search and speech — in English and Indian languages — with Shipping Labs.
- **Internal links:** /services/llm-development, /services/ai-chatbot-development, /services/machine-learning-development, /contact, /services

#### `/services/computer-vision-development` — Computer Vision Development
- **H1:** Vision systems that read the world your product sees
- **Angle:** Image and video features — inspection, document capture, recognition, or in-app camera flows — with a measured error rate.
- **Cover:** Image sources and rights; labelling; model choice; on-device vs cloud; evaluation; product UX; monitoring in production.
- **FAQs to answer:** On-device vs cloud; lighting and real-world conditions; privacy of images; how much labelled data you need; planning bands.
- **SEO title:** Computer Vision Development | Shipping Labs
- **Meta description:** Custom computer vision for inspection, document capture and recognition, with a measured error rate and a clear path to production.
- **Internal links:** /services/machine-learning-development, /services/mobile-app-development, /services/ai-development, /contact, /services

#### `/services/data-analytics` — Data Analytics
- **H1:** Analytics that answer the questions you actually ask
- **Angle:** Event and business data turned into trusted metrics, dashboards and the habit of using them in product decisions.
- **Cover:** Question and KPI workshop; tracking plan; warehouse or warehouse-lite setup; dashboard set; definitions document; handover training.
- **FAQs to answer:** What tools you use; can you work with our existing data; how long to a first dashboard; who maintains it; cost.
- **SEO title:** Data Analytics Services | Shipping Labs
- **Meta description:** Get trusted metrics and dashboards from Shipping Labs — a tracking plan, clear definitions and views your team will actually use.
- **Internal links:** /services/business-intelligence, /services/data-engineering, /services/product-discovery, /contact, /services

#### `/services/big-data-solutions` — Big Data Solutions
- **H1:** Data platforms that keep up with the volume you have
- **Angle:** Data lakes, streaming and lakehouse work on AWS, Azure or GCP, sized to the problem — not a platform for its own sake.
- **Cover:** Current-state review; architecture; ingestion; storage layout; processing (batch and stream); governance; cost controls; operations handover.
- **FAQs to answer:** When you actually need a lakehouse; cloud choice; cost control; how you migrate off a tangle of exports; planning bands.
- **SEO title:** Big Data Solutions | Shipping Labs
- **Meta description:** Design and build data lakes, streaming pipelines and lakehouse platforms on AWS, Azure or GCP, sized to your problem, not a brochure architecture.
- **Internal links:** /services/data-engineering, /services/cloud-services, /services/data-analytics, /contact, /services

#### `/services/business-intelligence` — Business Intelligence
- **H1:** BI your operators can trust and maintain
- **Angle:** Power BI, Tableau, Looker or a lighter stack — with agreed definitions, not a graveyard of unused dashboards.
- **Cover:** Stakeholder and question mapping; semantic definitions; dashboard build; access control; training; a backlog for the next iteration.
- **FAQs to answer:** Which BI tool; can you model our metrics; who updates dashboards; typical time to first value; cost.
- **SEO title:** Business Intelligence (BI) | Shipping Labs
- **Meta description:** Power BI, Tableau or Looker dashboards with agreed metric definitions, access control and training — built so your team can keep them current.
- **Internal links:** /services/data-analytics, /services/data-engineering, /contact, /services

#### `/services/data-engineering` — Data Engineering
- **H1:** Reliable pipelines, so the numbers stop breaking
- **Angle:** Ingestion, transformation and testing for the data your product and your reports depend on.
- **Cover:** Source inventory; pipeline design; transformation and tests; orchestration; data quality checks; documentation; handover.
- **FAQs to answer:** Tools you prefer; batch vs streaming; how you test pipelines; working with our data team; planning bands.
- **SEO title:** Data Engineering Services | Shipping Labs
- **Meta description:** Build reliable data pipelines — ingestion, transformation, tests and quality checks — so product and finance numbers stop breaking.
- **Internal links:** /services/big-data-solutions, /services/mlops-services, /services/data-analytics, /contact, /services

#### `/services/mlops-services` — MLOps Services
- **H1:** MLOps so a model can be retrained and rolled back
- **Angle:** The path from a notebook to versioned models, monitored inference, and a rollback you would actually use.
- **Cover:** Current model audit; training pipeline; registry and versioning; deployment; monitoring (quality, latency, cost); rollback; documentation.
- **FAQs to answer:** When you need MLOps vs a simple scheduled job; tools; who watches the monitors; cost of a first setup.
- **SEO title:** MLOps Services | Shipping Labs
- **Meta description:** Put models into production with versioning, monitoring, retraining and rollback. Shipping Labs sets up MLOps you can operate.
- **Internal links:** /services/machine-learning-development, /services/ci-cd-services, /services/data-engineering, /contact, /services

#### `/services/web-scraping` — Web Scraping and Data Extraction
- **H1:** Data extraction that respects the rules and stays maintainable
- **Angle:** Structured collection from public or permitted sources, with change detection, and a clear word on legality and terms of use.
- **Cover:** Source review and legal/terms check; extraction design; scheduling; change detection; delivery format; monitoring when a site changes.
- **FAQs to answer:** Is this legal for our use case (we will say no when it is not); anti-bot issues; how fresh the data is; maintenance; cost.
- **SEO title:** Web Scraping & Data Extraction | Shipping Labs
- **Meta description:** Maintainable data extraction from permitted sources, with change detection and a clear word on terms of use. Shipping Labs will decline work that is not legitimate.
- **Internal links:** /services/data-engineering, /services/backend-api-development, /contact, /services

### Cluster: Mobile and Web (`/services#mobile-and-web`)

Mega-menu group label: **Mobile and Web**. List every page below in the Services mega-menu under this group.

#### `/services/mobile-app-development` — Mobile App Development
- **H1:** Mobile apps people keep on their phones
- **Angle:** iOS, Android or cross-platform apps whose screens, device features and release work are written down before development starts.
- **Cover:** Product and platform advice; UX for small screens; iOS and Android (React Native or native); device features (camera, notifications, offline); app-store submission; post-launch fixes.
- **FAQs to answer:** Native vs cross-platform; how long a first app takes; store review; who owns the developer accounts; planning bands; maintenance after launch.
- **SEO title:** Mobile App Development | Shipping Labs
- **Meta description:** iOS and Android apps scoped before we build — screens, device features and store release. Code in your repository. Talk to Shipping Labs.
- **Internal links:** /services/mobile-app-consulting, /technologies/react-native-app-development, /services/mobile-app-testing, /case-studies/healthtech-patient-portal, /contact, /services

#### `/services/website-development` — Website Development
- **H1:** Fast, clear websites that are ready to rank
- **Angle:** Marketing and content sites on a modern stack, with performance, SEO fundamentals and a way for the client to update content.
- **Cover:** Sitemap and messaging; design; Next.js or a CMS where it fits; on-page SEO and performance; analytics; CMS training; handover.
- **FAQs to answer:** Next.js vs WordPress or another CMS; how long a marketing site takes; will we also do SEO after launch; planning bands.
- **SEO title:** Website Development | Shipping Labs
- **Meta description:** Fast, SEO-ready websites designed and built by Shipping Labs. Clear structure, a CMS you can use, and a written scope before we start.
- **Internal links:** /services/corporate-website-design, /services/cms-development, /services/seo-services, /free-website-audit, /contact, /services

#### `/services/web-application-development` — Web Application Development
- **H1:** Web apps that carry the product, not just the brochure
- **Angle:** Authenticated, data-heavy product experiences — dashboards, workflows, customer portals — built to be tested and extended.
- **Cover:** Information architecture; UX; application architecture; frontend and API; auth and roles; automated tests; CI/CD; handover.
- **FAQs to answer:** How this differs from a website; typical first-version scope; stack (Next.js, Node, PostgreSQL); planning bands; taking over an existing app.
- **SEO title:** Web Application Development | Shipping Labs
- **Meta description:** Product web apps — dashboards, portals and workflows — designed, built and tested by Shipping Labs, in a repository you own.
- **Internal links:** /services/custom-web-development, /technologies/nextjs-development, /case-studies/fintech-analytics-platform, /contact, /services

#### `/services/custom-web-development` — Custom Web Development
- **H1:** Custom web software when a template will not do
- **Angle:** Bespoke web software around a specific process, integration or product idea, scoped so it does not grow into an accidental platform.
- **Cover:** Discovery of the process; scope cut; custom UX; tailored data model and APIs; integrations; tests; documentation.
- **FAQs to answer:** When to go custom vs a packaged tool; how you stop scope expanding; who maintains it; planning bands.
- **SEO title:** Custom Web Development | Shipping Labs
- **Meta description:** Bespoke web software around your process and integrations, with a written cut of the first version and code you own. Built by Shipping Labs.
- **Internal links:** /services/web-application-development, /services/custom-software-development, /services/backend-api-development, /contact, /services

#### `/services/corporate-website-design` — Corporate Website Design
- **H1:** A company website that explains the work clearly
- **Angle:** Positioning, structure and design for a corporate or studio site — not a decoration pass on a weak message.
- **Cover:** Message and sitemap; page templates; visual design; responsive build; basic SEO and performance; content guidance; CMS if needed.
- **FAQs to answer:** Do you write the copy; how many pages in a first version; brand guidelines; planning bands; difference vs a product web app.
- **SEO title:** Corporate Website Design | Shipping Labs
- **Meta description:** Company websites with clear structure, strong page templates and a build your team can update. Designed and shipped by Shipping Labs.
- **Internal links:** /services/website-development, /services/branding-logo-design, /services/ui-ux-design, /contact, /services

#### `/services/ecommerce-development` — eCommerce Development
- **H1:** Stores that are straightforward to run and to pay in
- **Angle:** D2C and retail stores — custom or on a commerce platform — with catalogue, checkout, payments and the operations around them.
- **Cover:** Catalogue and information architecture; checkout and payments; shipping and tax; admin; integrations (fulfilment, email); performance and SEO; handover.
- **FAQs to answer:** Shopify or custom; marketplaces later; payment providers; international selling; planning bands; who manages merchandising.
- **SEO title:** eCommerce Development | Shipping Labs
- **Meta description:** Design and build a store your team can run — catalogue, checkout, payments and operations — with a written scope from Shipping Labs.
- **Internal links:** /services/b2b-ecommerce-development, /services/marketplace-development, /industries/retail-ecommerce, /contact, /services

#### `/services/b2b-ecommerce-development` — B2B eCommerce Development
- **H1:** B2B commerce that understands accounts, credit and bulk orders
- **Angle:** Customer-specific pricing, quotes, bulk ordering, credit terms and ERP sync — not a D2C store with the prices hidden.
- **Cover:** Account and role model; price lists and quotes; bulk and repeat orders; credit and invoicing; ERP or accounting sync; sales-rep tools; handover.
- **FAQs to answer:** Can you sync with our ERP; guest vs account shopping; approvals; planning bands; phased rollouts.
- **SEO title:** B2B eCommerce Development | Shipping Labs
- **Meta description:** B2B stores and portals with account pricing, bulk orders, credit terms and ERP sync. Scoped and built by Shipping Labs for wholesale teams.
- **Internal links:** /services/ecommerce-development, /services/erp-solutions, /industries/manufacturing, /contact, /services

#### `/services/marketplace-development` — Marketplace Software Development
- **H1:** Two-sided marketplaces with a fair, clear split of money and work
- **Angle:** Buyer and seller (or provider) experiences, commissions, split payments, trust and operations — built as a first version you can actually launch.
- **Cover:** Role and journey mapping; listings; search; payments and commissions; messaging or fulfilment; trust and moderation; admin; launch checklist.
- **FAQs to answer:** How you launch with liquidity in mind (product scope, not growth guarantees); payment splitting; taking a cut; planning bands; later features.
- **SEO title:** Marketplace Development | Shipping Labs
- **Meta description:** Custom multi-vendor marketplaces: listings, search, split payments, commissions and admin. Your brand, your rules, your code.
- **Internal links:** /solutions/multi-vendor-marketplace, /services/ecommerce-development, /services/saas-development, /contact, /services

#### `/services/backend-api-development` — Backend and API Development
- **H1:** APIs and backends that other surfaces can trust
- **Angle:** REST or GraphQL APIs, data models, auth and the boring reliability work that stops a product falling over.
- **Cover:** Domain model; API design; auth and permissions; persistence; background jobs; tests; docs (OpenAPI or equivalent); observability.
- **FAQs to answer:** REST vs GraphQL; can you work with our existing frontend or mobile app; rate limits and versioning; planning bands.
- **SEO title:** Backend & API Development | Shipping Labs
- **Meta description:** REST and GraphQL APIs, data models, auth and background jobs — designed, tested and documented so web and mobile clients can depend on them.
- **Internal links:** /services/web-application-development, /technologies/nodejs-development, /services/custom-software-development, /contact, /services

#### `/services/cms-development` — CMS Development
- **H1:** A CMS your team will actually update
- **Angle:** Headless or traditional CMS work, with a content model that matches how the team writes, not a dump of fields.
- **Cover:** Content model; editor experience; preview; roles; integration with the front end; migration of existing content; training.
- **FAQs to answer:** Headless vs traditional; which CMS; can editors preview; migration; planning bands.
- **SEO title:** CMS Development | Shipping Labs
- **Meta description:** Headless or traditional CMS builds with a content model your editors will use, preview, roles and training — by Shipping Labs.
- **Internal links:** /services/website-development, /technologies/nextjs-development, /services/content-marketing, /contact, /services

#### `/services/wearable-app-development` — Wearable App Development
- **H1:** Companion apps for the wrist and the device in someone’s pocket
- **Angle:** Apple Watch, Wear OS and Bluetooth-connected experiences that do a few things well, with battery and connectivity in the scope.
- **Cover:** Use-case cut; watch or wearable UX; pairing and BLE; data sync with the phone app; platform guidelines; testing on hardware; store submission.
- **FAQs to answer:** Do we need a phone app too; hardware you support; battery concerns; planning bands; how you test.
- **SEO title:** Wearable App Development | Shipping Labs
- **Meta description:** Apple Watch, Wear OS and BLE companion apps, scoped around a few useful jobs, battery and reliable sync. Built by Shipping Labs.
- **Internal links:** /services/mobile-app-development, /services/iot-development, /industries/fitness-wellness, /contact, /services

#### `/services/mobile-app-consulting` — Mobile App Consulting
- **H1:** A clear recommendation on what to build on a phone, and how
- **Angle:** Platform choice, MVP cut, store strategy and risks, written down before a build budget is committed.
- **Cover:** Audience and job-to-be-done; native vs cross-platform; MVP feature cut; store and compliance notes; estimate approach; recommended next step.
- **FAQs to answer:** Do you also build after the advice; how long consulting takes; native vs React Native or Flutter; cost of the advisory work.
- **SEO title:** Mobile App Consulting | Shipping Labs
- **Meta description:** Get a written recommendation on platform, first-version scope and store strategy before you commit a mobile build budget.
- **Internal links:** /services/mobile-app-development, /services/product-discovery, /services/mvp-development, /contact, /services

#### `/services/website-maintenance` — Website Maintenance and Support
- **H1:** Quiet, planned care for a site that is already live
- **Angle:** Updates, security patches, uptime watch, small improvements and a backlog — so the site does not rot after launch.
- **Cover:** Handover or audit of the current site; patch and dependency cadence; uptime and backups; content help; small-change backlog; monthly notes.
- **FAQs to answer:** What a typical month includes; response times; what is not included (large new builds); pricing as `[PLACEHOLDER: maintenance retainer, typical annual range]`; can you take over a site you did not build.
- **SEO title:** Website Maintenance & Support | Shipping Labs
- **Meta description:** Keep a live site patched, backed up and improving with a small, planned backlog. Ask Shipping Labs for a maintenance plan.
- **Internal links:** /services/website-development, /services/application-maintenance-support, /pricing, /contact, /services

### Cluster: Design and Experience (`/services#design-and-experience`)

Mega-menu group label: **Design and Experience**. List every page below in the Services mega-menu under this group.

#### `/services/ui-ux-design` — UI/UX Design
- **H1:** Interfaces people can use without a walkthrough
- **Angle:** Research, structure, visual design and a Figma system that engineering can actually build from.
- **Cover:** Research and flows; wireframes; visual design; interactive prototype; design system in Figma; design-dev handoff; a pass after implementation.
- **FAQs to answer:** Do you also build the product; how many revision rounds; do we need research; planning bands; what we receive in Figma.
- **SEO title:** UI/UX Design | Shipping Labs
- **Meta description:** UX research, flows, UI and a Figma design system your engineers can build from. Shipping Labs designs the first version before we write code.
- **Internal links:** /services/product-design-prototyping, /services/ux-research, /services/web-application-development, /contact, /services

#### `/services/product-design-prototyping` — Product Design and Prototyping
- **H1:** A clickable prototype before you pay for a full build
- **Angle:** Interactive prototypes for tests, investor conversations and a tighter estimate — close enough to the real product to learn from.
- **Cover:** Problem and user mapping; key flows; mid or high-fidelity prototype; click-through for testing or demos; notes for engineering; recommended first-version cut.
- **FAQs to answer:** How long a prototype takes; can it be used in a fundraise; do you then build it; fidelity level; cost.
- **SEO title:** Product Design & Prototyping | Shipping Labs
- **Meta description:** Clickable prototypes for tests, investor demos and a tighter estimate. Shipping Labs designs the first version before the build starts.
- **Internal links:** /services/ui-ux-design, /services/mvp-development, /services/product-discovery, /contact, /services

#### `/services/customer-experience-design` — Customer Experience (CX) Design
- **H1:** The whole journey, not only the screens
- **Angle:** Map and improve the path across web, app, email and support so the product feels like one company.
- **Cover:** Journey mapping; pain-point research; service and product changes; content and tone; handoff points; a prioritised backlog; measurement suggestions.
- **FAQs to answer:** How this differs from UI design; do you need existing analytics; workshops with our team; planning bands.
- **SEO title:** Customer Experience (CX) Design | Shipping Labs
- **Meta description:** Map and improve the journey across web, app, email and support so customers feel one coherent product. Designed with Shipping Labs.
- **Internal links:** /services/ui-ux-design, /services/ux-research, /services/digital-marketing, /contact, /services

#### `/services/branding-logo-design` — Branding and Logo Design
- **H1:** A brand that can live on a product, not only a letterhead
- **Angle:** Name support if needed, logo, colour, type, and simple product and launch applications.
- **Cover:** Discovery of positioning; logo and wordmark; colour and typography; basic brand rules; a few product and marketing applications; export-ready files.
- **FAQs to answer:** Do you rename companies; what files we get; how this works with product UI; planning bands; revision process.
- **SEO title:** Branding & Logo Design | Shipping Labs
- **Meta description:** Logo, colour, type and simple product applications — a compact brand system your app and site can actually use. By Shipping Labs.
- **Internal links:** /services/ui-ux-design, /services/digital-marketing, /services/corporate-website-design, /contact, /services

#### `/services/ux-research` — UX Research and Usability Testing
- **H1:** Evidence before you bet the next release on a guess
- **Angle:** Interviews, usability tests and straightforward findings your team can act on in the next sprint.
- **Cover:** Research questions; recruitment approach; interviews or tests; analysis; a short findings document; recommended changes; optional follow-up test.
- **FAQs to answer:** How many users; remote or in person; do you recruit; how quickly we can get findings; cost.
- **SEO title:** UX Research & Usability Testing | Shipping Labs
- **Meta description:** Interviews and usability tests with clear findings your team can use in the next sprint. UX research led by Shipping Labs, before you bet a release on a guess.
- **Internal links:** /services/ui-ux-design, /services/product-discovery, /services/product-design-prototyping, /contact, /services

### Cluster: Software Engineering (`/services#software-engineering`)

Mega-menu group label: **Software Engineering**. List every page below in the Services mega-menu under this group.

#### `/services/custom-software-development` — Custom Software Development
- **H1:** Software shaped around your process, not the other way around
- **Angle:** Bespoke systems for a specific way of working, integrated with what you already use, delivered in a repository you own.
- **Cover:** Discovery; written scope; architecture; design and build; integrations; tests; deployment; handover and optional maintenance.
- **FAQs to answer:** Build vs buy; how you control scope; who owns the code; taking over existing systems; planning bands.
- **SEO title:** Custom Software Development | Shipping Labs
- **Meta description:** Custom software designed around your process, integrated with the tools you already use, and delivered in a repository you own.
- **Internal links:** /services/software-product-engineering, /services/enterprise-software-development, /services/mvp-development, /contact, /services

#### `/services/software-product-engineering` — Software Product Engineering
- **H1:** Engineering for a product that has to keep shipping
- **Angle:** Ongoing product engineering: architecture, quality, releases and the roadmap after the first version is live.
- **Cover:** Product and architecture review; roadmap slicing; design-engineering cadence; quality gates; release process; observability; iteration after launch.
- **FAQs to answer:** How this differs from a one-off project; team shape; existing codebase take-over; planning bands vs dedicated capacity.
- **SEO title:** Software Product Engineering | Shipping Labs
- **Meta description:** Senior product engineering after the first version — architecture, quality gates, releases and a roadmap you can keep shipping.
- **Internal links:** /services/saas-development, /services/custom-software-development, /hire-developers, /contact, /services

#### `/services/mvp-development` — MVP Planning and Execution
- **H1:** Launch your MVP in weeks, not months
- **Angle:** The smallest production-ready first version, cut in writing before any code, and built so it does not have to be thrown away.
- **Cover:** Scope workshop; clickable prototype; web and/or mobile MVP; payments if needed; analytics; quality gates; launch; a first iteration after launch.
- **FAQs to answer:** What you leave out of v1; typical timelines as ranges; who owns the code; fixed scope vs learning as we go; which planning band is common; investor-ready demos.
- **SEO title:** MVP Development for Startups | Shipping Labs
- **Meta description:** Plan and build a production-ready MVP with a written scope, a clear cut, and code in your repository. Shipping Labs helps you launch the first version.
- **Internal links:** /services/product-discovery, /services/poc-development, /services/ui-ux-design, /calculators/mvp-timeline-estimator, /pricing, /contact, /services

#### `/services/poc-development` — Proof of Concept (POC)
- **H1:** A proof of concept that answers a specific question
- **Angle:** A short, time-boxed build to test a technical or product risk — not a disguised MVP.
- **Cover:** The question to answer; success criteria; the smallest experiment; a short build; a written conclusion; recommended next step (stop, pivot, or go to MVP).
- **FAQs to answer:** How this differs from an MVP; how long a POC takes; will the code be reusable; cost; what if the answer is no.
- **SEO title:** Proof of Concept (POC) Development | Shipping Labs
- **Meta description:** Time-boxed POCs that answer a specific product or technical question before you fund an MVP. Clear criteria, then a written conclusion.
- **Internal links:** /services/mvp-development, /services/product-discovery, /services/ai-consulting, /contact, /services

#### `/services/product-discovery` — Product Discovery and Strategy
- **H1:** A first version you can defend, before you hire a build team
- **Angle:** Market, user and technical discovery that ends in a scoped first release, a prototype when it helps, and a realistic plan.
- **Cover:** Problem and audience; competitive and technical notes; user journeys; recommended first version; prototype if useful; plan and planning band; risks.
- **FAQs to answer:** How long discovery takes; what we deliver; do you also design and build; involving co-founders or investors; cost.
- **SEO title:** Product Discovery & Strategy | Shipping Labs
- **Meta description:** Discovery that ends in a scoped first release, a clear cut and a realistic plan — before Shipping Labs or anyone else starts a full build.
- **Internal links:** /services/mvp-development, /services/ux-research, /services/product-design-prototyping, /how-it-works, /contact, /services

#### `/services/saas-development` — SaaS Development
- **H1:** Multi-tenant SaaS, built as a product you can bill for
- **Angle:** Tenancy, billing, onboarding, admin, analytics and the operational work of a software business — not a single-tenant app in disguise.
- **Cover:** Tenancy and isolation; auth and roles; onboarding; billing and plans; admin console; APIs; observability; a launch-ready first slice.
- **FAQs to answer:** How you isolate tenants; billing providers; existing design; planning bands; migrating from a single-tenant app.
- **SEO title:** SaaS Development | Shipping Labs
- **Meta description:** Multi-tenant SaaS with billing, onboarding, admin and APIs. Shipping Labs scopes a first slice you can actually charge for.
- **Internal links:** /industries/saas, /services/software-product-engineering, /services/web-application-development, /contact, /services

#### `/services/enterprise-software-development` — Enterprise Software Development
- **H1:** Enterprise software that fits how the organisation already works
- **Angle:** Internal and customer-facing systems with roles, approvals, audit trails and integrations, delivered in phases.
- **Cover:** Stakeholder and process mapping; security and roles; integration landscape; phased scope; build and test; change-over; training and handover.
- **FAQs to answer:** Can you work with our IT and security reviews; on-prem vs cloud; planning bands; phased delivery; existing vendor systems.
- **SEO title:** Enterprise Software Development | Shipping Labs
- **Meta description:** Internal and customer systems with roles, approvals, audit trails and integrations, delivered in phases by Shipping Labs.
- **Internal links:** /services/custom-software-development, /services/application-modernization, /industries/banking-financial-services, /contact, /services

#### `/services/application-maintenance-support` — Application Maintenance and Support
- **H1:** Care and small changes for software that is already earning its keep
- **Angle:** Monitoring, fixes, dependency updates and a planned backlog of small features, with a clear line between maintenance and a new project.
- **Cover:** Onboarding and audit; SLAs we can actually keep (state them as proposals, not invented guarantees — confirm in the agreement); patches; bug triage; small enhancements; monthly notes.
- **FAQs to answer:** What is included; response times as `[PLACEHOLDER: support response times]`; price as `[PLACEHOLDER: maintenance retainer, typical annual range]`; taking over code we did not write.
- **SEO title:** Application Maintenance & Support | Shipping Labs
- **Meta description:** Monitoring, patches, fixes and a small feature backlog for live applications. Ask Shipping Labs for a maintenance plan you can actually use.
- **Internal links:** /services/website-maintenance, /services/it-support-services, /pricing, /contact, /services

#### `/services/it-support-services` — IT Support and Managed Services
- **H1:** Practical IT support around the products we ship
- **Angle:** Operational support for the applications, environments and tools your team uses day to day — scoped honestly, not a global service desk we cannot staff.
- **Cover:** Support scope and channels; environment watch; access and accounts; incident notes; monthly review; escalation into a project when the work is larger.
- **FAQs to answer:** Hours and channels using `[PLACEHOLDER: business hours]`; what we do not cover; relationship to application maintenance; cost placeholder.
- **SEO title:** IT Support & Managed Services | Shipping Labs
- **Meta description:** Scoped operational support for the applications and environments Shipping Labs ships — honest coverage, clear escalation, no inflated promises.
- **Internal links:** /services/application-maintenance-support, /services/managed-cloud-services, /contact, /services

#### `/services/custom-platform-development` — Custom Platform Development
- **H1:** A platform other products and teams can build on
- **Angle:** Shared services, APIs, admin and extension points for a product line — started with one real consumer of the platform, not a speculative framework.
- **Cover:** Domain and tenancy; core services; APIs and events; admin; first consuming product; documentation for internal teams; operations.
- **FAQs to answer:** When you need a platform vs a well-structured app; how you avoid boiling the ocean; planning bands; who uses the platform first.
- **SEO title:** Custom Platform Development | Shipping Labs
- **Meta description:** Shared services, APIs and admin for a product line — built around a first real consumer, not a speculative framework. From Shipping Labs.
- **Internal links:** /services/saas-development, /services/backend-api-development, /services/software-product-engineering, /contact, /services

#### `/services/startup-solutions` — Startup Solutions
- **H1:** A complete first-product path for founders
- **Angle:** Idea shaping, MVP, technical advice, and a build that is ready to show investors and early customers — with a founder still close to the work.
- **Cover:** Discovery; first-version cut; design; MVP build; quality and launch; measurement; advice on what to do next (including fractional technical leadership when it fits).
- **FAQs to answer:** Who we work with (stage); whether we take equity (do not invent a policy — use `[PLACEHOLDER: equity policy, if any]`); typical planning bands; IP; time zones.
- **SEO title:** Startup MVP & Product Solutions | Shipping Labs
- **Meta description:** From idea to a first launch: discovery, design, MVP, quality and handover. A founder-led studio for startups that need to ship.
- **Internal links:** /services/mvp-development, /services/product-discovery, /hire-developers/virtual-cto, /pricing, /contact, /services

### Cluster: Modernization and Transformation (`/services#modernization-and-transformation`)

Mega-menu group label: **Modernization and Transformation**. List every page below in the Services mega-menu under this group.

#### `/services/digital-transformation` — Digital Transformation
- **H1:** Move the work off paper, spreadsheets and disconnected tools
- **Angle:** A staged programme: the processes, the software, and the cutover — industry-aware, and tied to a written first slice.
- **Cover:** Current-state workshops; opportunity map; first-slice scope; design and build; integration; change-over and training; a plan for the next stage.
- **FAQs to answer:** Where to start; how this differs from a single app project; industry pages; planning bands; working with internal IT.
- **SEO title:** Digital Transformation Services | Shipping Labs
- **Meta description:** Staged digital transformation: map the work, scope a first slice, and replace paper and scattered tools with software your team will use.
- **Internal links:** /digital-transformation, /services/legacy-modernization, /how-it-works, /contact, /services

#### `/services/legacy-modernization` — Legacy Software Modernization
- **H1:** Modernise a legacy system without a reckless rewrite
- **Angle:** Understand the current system, ring-fence what is valuable, and replace or wrap it in stages with a cutover you can reverse if needed.
- **Cover:** System and risk audit; strangler or replacement plan; data migration approach; first slice; integration with what remains; cutover; hypercare.
- **FAQs to answer:** Do you always rewrite; what if source code is poor or missing; downtime; planning bands; how long a first slice takes.
- **SEO title:** Legacy Software Modernization | Shipping Labs
- **Meta description:** Modernise legacy software in stages — audit, a reversible cutover plan, and a first slice that reduces risk rather than betting on a big-bang rewrite.
- **Internal links:** /services/application-modernization, /services/platform-migration, /services/enterprise-software-development, /contact, /services

#### `/services/application-modernization` — Application Modernization
- **H1:** Bring a living application onto a stack you can keep shipping on
- **Angle:** Cloud, containers, APIs, a UI refresh, or a modularisation — chosen because they remove a real constraint, not because they are fashionable.
- **Cover:** Constraint diagnosis; target architecture; incremental plan; refactor or rewrite decisions; automated tests as a safety net; rollout.
- **FAQs to answer:** Cloud vs on-prem; microservices (when not to); UI-only modernisation; planning bands; partnership with an internal team.
- **SEO title:** Application Modernization | Shipping Labs
- **Meta description:** Modernise a living app — cloud, APIs, UI or architecture — to remove a real constraint, with tests and a staged rollout.
- **Internal links:** /services/legacy-modernization, /services/cloud-migration, /services/ci-cd-services, /contact, /services

#### `/services/erp-modernization` — ERP Modernization
- **H1:** An ERP landscape that matches how the business actually runs
- **Angle:** Re-implement, integrate or wrap an ERP so people stop fighting the system and keeping shadow spreadsheets.
- **Cover:** Process and pain mapping; package vs custom decision; data quality; integration; role-based UX; phased go-live; training.
- **FAQs to answer:** Do you replace the ERP or sit on top of it; vendors you work with; planning bands; reporting during cutover.
- **SEO title:** ERP Modernization | Shipping Labs
- **Meta description:** Re-implement, integrate or wrap an ERP so teams can stop maintaining shadow spreadsheets. Phased go-lives by Shipping Labs.
- **Internal links:** /services/erp-solutions, /services/legacy-modernization, /industries/manufacturing, /contact, /services

#### `/services/platform-migration` — Platform Migration
- **H1:** Move platforms with a cutover you can explain
- **Angle:** Migrations off ageing frameworks, hosting or commerce stacks, planned around data, cutover and a rollback.
- **Cover:** Inventory and risk; target platform; parity list; data migration; dual-run or switch plan; QA; cutover and rollback; post-migration hypercare.
- **FAQs to answer:** Downtime expectations; SEO during a site move; feature parity; planning bands; when not to migrate yet.
- **SEO title:** Platform Migration | Shipping Labs
- **Meta description:** Migrate frameworks, hosting or commerce stacks with a parity list, a data plan and a rollback. Shipping Labs treats cutover as part of the scope.
- **Internal links:** /services/cloud-migration, /services/application-modernization, /services/legacy-modernization, /contact, /services

### Cluster: Digital Growth (`/services#digital-growth`)

Mega-menu group label: **Digital Growth**. List every page below in the Services mega-menu under this group.

#### `/services/digital-marketing` — Digital Marketing
- **H1:** Growth work measured on leads and revenue, not vanity metrics
- **Angle:** A marketing programme tied to a launch or a live product: channels, measurement and the content that actually supports a sale.
- **Cover:** Positioning and offer; channel plan; landing pages; analytics and conversion tracking; campaign setup; reporting against agreed numbers; iteration.
- **FAQs to answer:** Which channels; do you also build the site; how you report; typical retainers as `[PLACEHOLDER: marketing retainer]`; what ‘done’ looks like in the first 90 days.
- **SEO title:** Digital Marketing for Products | Shipping Labs
- **Meta description:** Product marketing measured on leads and revenue: positioning, landing pages, campaigns and analytics. Planned and run with Shipping Labs.
- **Internal links:** /services/seo-services, /services/ppc-management, /services/content-marketing, /services/branding-logo-design, /contact, /services

#### `/services/seo-services` — SEO Services
- **H1:** SEO for product and marketing sites that deserve to be found
- **Angle:** Technical foundations, information architecture and useful pages — not a promise of number-one rankings.
- **Cover:** Technical audit; keyword and intent map; on-page work; internal linking; content recommendations; measurement; a 90-day plan.
- **FAQs to answer:** Do you guarantee rankings (no); how this works with a site you did not build; content writing; typical planning or retainer placeholder; how long until you see movement.
- **SEO title:** SEO Services | Shipping Labs
- **Meta description:** Technical SEO, information architecture and useful pages for product and marketing sites. No ranking guarantees — a clear 90-day plan instead.
- **Internal links:** /services/content-marketing, /services/website-development, /free-website-audit, /contact, /services

#### `/services/social-media-marketing` — Social Media Marketing
- **H1:** Social that supports the product, not a content treadmill for its own sake
- **Angle:** A practical presence on the networks that matter to the audience — often LinkedIn, Instagram, and others you choose on purpose.
- **Cover:** Audience and channel choice; profile and brand setup; a content rhythm; creative; community replies (scoped); light paid amplification; monthly review.
- **FAQs to answer:** Which networks; do you invent a daily posting machine; organic vs paid; retainer placeholder; what we need from the founder.
- **SEO title:** Social Media Marketing | Shipping Labs
- **Meta description:** A practical social presence that supports the product — channel choice, a rhythm you can keep, and reporting that is honest about results.
- **Internal links:** /services/digital-marketing, /services/content-marketing, /services/branding-logo-design, /contact, /services

#### `/services/ppc-management` — PPC and Paid Ads
- **H1:** Paid acquisition with a clear cost per lead you can live with
- **Angle:** Google, Meta and LinkedIn campaigns set up with tracking, a landing path, and a weekly look at what to stop.
- **Cover:** Offer and audience; account and pixel setup; tracking; campaign build; landing-page recommendations; weekly optimisation; a simple report.
- **FAQs to answer:** Minimum spend (do not invent one — `[PLACEHOLDER: minimum recommended ad spend]`); who owns the ad accounts; landing pages; how quickly you can tell if it works.
- **SEO title:** PPC & Paid Ads Management | Shipping Labs
- **Meta description:** Google, Meta and LinkedIn ads with tracking, a clear landing path and honest weekly reporting. Shipping Labs sets paid acquisition up to be judged on leads.
- **Internal links:** /services/digital-marketing, /services/seo-services, /services/website-development, /contact, /services

#### `/services/content-marketing` — Content Marketing
- **H1:** Content that helps a buyer understand the product
- **Angle:** Useful pages, emails and explainers tied to search intent and the sales path — not a blog we have agreed not to build on this website, and not content for its own sake.
- **Cover:** Topic and intent map; on-site pages (services, comparisons, guides as site pages); email or lifecycle copy if needed; editing; measurement of useful engagement and leads.
- **FAQs to answer:** Do you write in our voice; where content lives (on this marketing site as pages, not a blog section unless a later decision is made); how many pieces in a first month; cost.
- **SEO title:** Content Marketing | Shipping Labs
- **Meta description:** Useful pages and lifecycle content that help a buyer understand the product and find it on search. Planned and written with Shipping Labs.
- **Internal links:** /services/seo-services, /services/digital-marketing, /contact, /services

#### `/services/technology-consulting` — Technology Consulting
- **H1:** A second opinion on stack, architecture and vendors
- **Angle:** Architecture reviews, stack choices, roadmaps and vendor selection — and fractional technical leadership when a founder needs it.
- **Cover:** Current-state review; options and trade-offs; recommended path; cost and risk notes; a written recommendation; optional follow-on build or virtual CTO support.
- **FAQs to answer:** How long a review takes; do you then implement; difference vs virtual CTO; independence if we later bid to build; cost.
- **SEO title:** Technology Consulting | Shipping Labs
- **Meta description:** Architecture reviews, stack choices, roadmaps and vendor selection — a written recommendation a founder can act on. From Shipping Labs.
- **Internal links:** /hire-developers/virtual-cto, /services/ai-consulting, /services/product-discovery, /contact, /services

### Cluster: Enterprise and Automation (`/services#enterprise-and-automation`)

Mega-menu group label: **Enterprise and Automation**. List every page below in the Services mega-menu under this group.

#### `/services/salesforce-services` — Salesforce Solutions
- **H1:** Salesforce work that matches the way you sell and support
- **Angle:** Sales Cloud, Service Cloud, automation, integrations and data migration — scoped to a real process, not a pile of unused objects.
- **Cover:** Process mapping; org and data model; automation (Flow or appropriate tools); UI for users; integrations; data migration; training; handover.
- **FAQs to answer:** Do you take over an existing org; Apex vs declarative; licenses (we do not invent partner status — do not claim certifications we have not confirmed: `[PLACEHOLDER: Salesforce partnership or certifications, if any]`); planning bands.
- **SEO title:** Salesforce Solutions | Shipping Labs
- **Meta description:** Salesforce process design, automation, integrations and data migration, scoped to how you actually sell and support. Built and handed over by Shipping Labs.
- **Internal links:** /services/crm-solutions, /hire-developers/hire-salesforce-developers, /contact, /services

#### `/services/rpa-automation` — RPA
- **H1:** Robotic process automation for work that is still stuck in a UI
- **Angle:** Attended or unattended automation with UiPath, Power Automate or Python — when an API is not available and the process is stable enough to automate.
- **Cover:** Process audit; bot vs API vs workflow-tool decision; build; exception handling; monitoring; documentation; a named process owner on the client side.
- **FAQs to answer:** When RPA is the wrong tool; tools you use; how you handle screen changes; planning bands; security of credentials.
- **SEO title:** RPA Services | Shipping Labs
- **Meta description:** Automate stable, repetitive work with UiPath, Power Automate or Python when an API is not available. Shipping Labs will say when RPA is the wrong tool.
- **Internal links:** /services/workflow-automation, /services/business-process-automation, /contact, /services

#### `/services/erp-solutions` — ERP Solutions
- **H1:** ERP that people will use, integrated with the rest of the business
- **Angle:** Selection support, implementation, integration and the custom surfaces an off-the-shelf ERP will not give you.
- **Cover:** Process and package fit; implementation or integration; data migration; custom modules or portals; reporting; training; phased go-live.
- **FAQs to answer:** Do you sell your own ERP (no); which packages; custom vs configuration; planning bands; manufacturing, distribution or services examples.
- **SEO title:** ERP Solutions | Shipping Labs
- **Meta description:** ERP selection support, implementation, integration and the custom portals an off-the-shelf system will not give you. Delivered in phases.
- **Internal links:** /services/erp-modernization, /services/advanced-inventory-management, /industries/manufacturing, /contact, /services

#### `/services/crm-solutions` — CRM Solutions
- **H1:** A CRM modelled on your pipeline, not a generic sales board
- **Angle:** Custom or tailored CRM systems — including the option of a system you own — with the data model, automations and integrations you actually need.
- **Cover:** Pipeline and data model; implementation or custom build; integrations (email, billing, support); permissions; migration; reporting; training.
- **FAQs to answer:** Custom CRM vs Salesforce or HubSpot; per-user fees of packaged CRMs vs owning the code; planning bands; data migration.
- **SEO title:** CRM Solutions | Shipping Labs
- **Meta description:** A CRM modelled on your pipeline: packaged, tailored or custom-built, with integrations, migration and training from Shipping Labs.
- **Internal links:** /solutions/crm-software, /services/salesforce-services, /services/custom-software-development, /contact, /services

#### `/services/microsoft-dynamics-365` — Microsoft Dynamics 365
- **H1:** Dynamics 365 shaped around the processes you already have
- **Angle:** Implementation, customisation and integration of Dynamics 365, with an honest scope and a training plan.
- **Cover:** Process fit; configuration and customisation; integrations; data migration; security roles; training; support after go-live.
- **FAQs to answer:** Apps in the Dynamics family you help with; `[PLACEHOLDER: Microsoft partnership or certifications, if any]`; planning bands; working with an existing partner.
- **SEO title:** Microsoft Dynamics 365 | Shipping Labs
- **Meta description:** Dynamics 365 implementation, customisation and integration, scoped to your processes, with migration and training from Shipping Labs.
- **Internal links:** /services/erp-solutions, /services/crm-solutions, /contact, /services

#### `/services/advanced-inventory-management` — Advanced Inventory Management
- **H1:** Inventory software for more than one warehouse and a real catalogue
- **Angle:** Stock, batches, warehouses, barcoding or RFID, forecasting and marketplace or store sync — in a system operators will use.
- **Cover:** Warehouse and catalogue model; receiving and fulfilment; batches and expiry if needed; barcode or RFID; forecasting where data allows; integrations; rollout.
- **FAQs to answer:** Multi-warehouse; marketplace sync; replacing spreadsheets; planning bands; hardware.
- **SEO title:** Inventory Management Software | Shipping Labs
- **Meta description:** Multi-warehouse inventory with batches, barcodes, forecasting and store or marketplace sync. Built around how your operators actually work.
- **Internal links:** /services/erp-solutions, /industries/retail-ecommerce, /industries/fmcg, /contact, /services

#### `/services/business-process-automation` — Business Process Automation
- **H1:** End-to-end process automation, not a single script
- **Angle:** Redesign and automate a process across tools — approvals, handoffs, records — so work moves without being chased.
- **Cover:** Process mapping; redesign; tool choice (workflow, RPA, custom); build; exceptions; audit trail; training; measurement.
- **FAQs to answer:** Where to start; overlap with RPA and workflow tools; planning bands; compliance and audit trails.
- **SEO title:** Business Process Automation | Shipping Labs
- **Meta description:** Redesign and automate a process across your tools — approvals, handoffs and records — with an audit trail and a team that will actually use it.
- **Internal links:** /services/workflow-automation, /services/rpa-automation, /services/ai-integration, /contact, /services

#### `/services/workflow-automation` — Workflow Automation
- **H1:** Workflows in n8n, Zapier, Make or a custom worker, built to be owned
- **Angle:** Reliable automations between the apps you already use, with error handling and documentation, and a recommendation when a workflow tool is no longer enough.
- **Cover:** Workflow inventory; tool choice; build; error handling and alerts; credentials hygiene; documentation; handover so your team can edit them.
- **FAQs to answer:** n8n vs Zapier vs custom; when to graduate to code; planning bands; who maintains the workflows.
- **SEO title:** Workflow Automation | Shipping Labs
- **Meta description:** Reliable n8n, Zapier, Make or custom workflows, with error handling and documentation your team can own. Built by Shipping Labs.
- **Internal links:** /services/business-process-automation, /services/ai-agent-development, /services/backend-api-development, /contact, /services

### Cluster: Cloud and DevOps (`/services#cloud-and-devops`)

Mega-menu group label: **Cloud and DevOps**. List every page below in the Services mega-menu under this group.

#### `/services/cloud-services` — Cloud Services
- **H1:** Cloud that is designed to be run, not only launched
- **Angle:** AWS, Azure or Google Cloud architecture, delivery and a handover your team can operate — including cost and access from the start.
- **Cover:** Requirements and provider fit; architecture; infrastructure as code; environments; security baselines; observability; handover documentation.
- **FAQs to answer:** Which cloud; multi-cloud (when not to); who holds the account (the client should); planning bands; existing accounts.
- **SEO title:** Cloud Services | Shipping Labs
- **Meta description:** AWS, Azure and Google Cloud architecture and delivery, with infrastructure as code, a security baseline and a handover your team can operate.
- **Internal links:** /services/cloud-migration, /services/cloud-consulting, /technologies/aws-development, /contact, /services

#### `/services/cloud-migration` — Cloud Migration
- **H1:** Move to the cloud with a plan for data, cutover and cost
- **Angle:** A migration off the current hosting or data centre, sequenced so you are not surprised on the night of the switch.
- **Cover:** Discovery and dependency map; target design; landing zone; migration waves; data; cutover and rollback; cost review after the move.
- **FAQs to answer:** Downtime; lift-and-shift vs refactor; planning bands; what you need from our side; cost after migration.
- **SEO title:** Cloud Migration | Shipping Labs
- **Meta description:** Migrate to AWS, Azure or GCP in waves, with a dependency map, a cutover plan and a rollback. Shipping Labs treats cost as part of the design.
- **Internal links:** /services/cloud-services, /services/platform-migration, /calculators/cloud-cost-savings-calculator, /contact, /services

#### `/services/cloud-consulting` — Cloud Consulting
- **H1:** A written view of your cloud, before you spend more on it
- **Angle:** Architecture, cost, security and a recommended path — useful before a migration, a large bill, or a new product environment.
- **Cover:** Account and architecture review; cost and risk notes; recommended target state; a sequenced plan; optional implementation follow-on.
- **FAQs to answer:** How long a review takes; do you need access to the account; independence; cost of the consulting work.
- **SEO title:** Cloud Consulting | Shipping Labs
- **Meta description:** A written review of architecture, cost and risk in your AWS, Azure or GCP estate, plus a sequenced plan you can act on. From Shipping Labs.
- **Internal links:** /services/cloud-cost-optimization, /services/cloud-security, /services/technology-consulting, /contact, /services

#### `/services/managed-cloud-services` — Managed Cloud Services
- **H1:** Someone accountable for the cloud we helped you set up
- **Angle:** Ongoing operation of environments: patches, access, backups, alerts and a monthly look at cost and risk — scoped to what we can staff honestly.
- **Cover:** Onboarding and baselines; monitoring and backups; access management; patching; incident response in agreed hours; monthly review.
- **FAQs to answer:** Hours using `[PLACEHOLDER: business hours]`; what is not included; relationship to DevOps retainers; price placeholder.
- **SEO title:** Managed Cloud Services | Shipping Labs
- **Meta description:** Ongoing operation of your cloud environments — monitoring, backups, access, patches and a monthly cost and risk review — scoped honestly.
- **Internal links:** /services/cloud-services, /services/application-maintenance-support, /contact, /services

#### `/services/cloud-cost-optimization` — Cloud Cost Optimization
- **H1:** A lower cloud bill without starving the product
- **Angle:** Find the waste, keep what the product needs, and leave you with budgets, alerts and a habit of review.
- **Cover:** Bill and architecture review; rightsizing; idle environments; storage and egress; AI or data usage if relevant; budgets and alerts; a written change list.
- **FAQs to answer:** Typical savings (do not promise a percentage); will you make the changes or only advise; how this works with AI token spend; cost of the engagement.
- **SEO title:** Cloud Cost Optimization | Shipping Labs
- **Meta description:** Find waste in AWS, Azure or GCP, keep what the product needs, and leave with budgets and alerts. Start with our cloud savings calculator.
- **Internal links:** /calculators/cloud-cost-savings-calculator, /services/cloud-consulting, /contact, /services

#### `/services/devops-consulting` — DevOps Consulting
- **H1:** A delivery path that matches the team you actually have
- **Angle:** A review of how you build, test, release and observe, with a practical set of changes — not a tool shopping list.
- **Cover:** Current delivery review; recommended pipeline and environments; security checkpoints; observability; a sequenced plan; optional implementation.
- **FAQs to answer:** Do you implement or only advise; tools you prefer (GitHub Actions and others); working with an existing DevOps person; cost.
- **SEO title:** DevOps Consulting | Shipping Labs
- **Meta description:** A practical review of how you build, test, release and observe, plus a sequenced plan your team can adopt. From Shipping Labs.
- **Internal links:** /services/ci-cd-services, /services/devops-automation, /services/technology-consulting, /contact, /services

#### `/services/devops-automation` — DevOps Automation
- **H1:** Automate the path from commit to a trustworthy environment
- **Angle:** Infrastructure as code, environment provisioning and the glue that removes manual release work.
- **Cover:** Inventory of manual steps; IaC; environment automation; secrets; pipeline integration; documentation; handover.
- **FAQs to answer:** Tools; existing cloud; planning bands; how you handle secrets; who owns the automation after handover.
- **SEO title:** DevOps Automation | Shipping Labs
- **Meta description:** Infrastructure as code, environment provisioning and automated release glue, handed over so your team can run it without us.
- **Internal links:** /services/ci-cd-services, /services/cloud-services, /hire-developers/hire-devops-engineers, /contact, /services

#### `/services/ci-cd-services` — CI/CD Pipeline Services
- **H1:** CI/CD from the first useful commit
- **Angle:** Pipelines that build, test and deploy with quality gates — set up early, not as an afterthought at launch.
- **Cover:** Pipeline design; GitHub Actions or the agreed tool; test gates; preview or staging deploys; production deploy strategy; secrets; badges and branch rules; docs.
- **FAQs to answer:** Can you add this to an existing repo; typical time to a first pipeline; required tests; planning bands.
- **SEO title:** CI/CD Pipeline Services | Shipping Labs
- **Meta description:** CI/CD pipelines that build, test and deploy with quality gates — often GitHub Actions — set up early and documented for your team.
- **Internal links:** /services/qa-testing, /services/automation-testing, /services/devops-automation, /contact, /services

#### `/services/devsecops-services` — DevSecOps
- **H1:** Security checks in the pipeline, not a scramble before launch
- **Angle:** Dependency, secret and SAST/DAST checks wired into delivery, plus a short list of issues that actually get fixed.
- **Cover:** Current pipeline review; secret scanning; dependency review; SAST/DAST where they pay off; policy for breaking builds; fix support; handover.
- **FAQs to answer:** Will builds start failing; tools; overlap with a security test; planning bands.
- **SEO title:** DevSecOps Services | Shipping Labs
- **Meta description:** Put secret scanning, dependency review and SAST/DAST into the pipeline, and fix the issues that matter. Shipping Labs sets this up to be usable.
- **Internal links:** /services/ci-cd-services, /services/application-security, /services/security-testing, /contact, /services

### Cluster: Quality and Security (`/services#quality-and-security`)

Mega-menu group label: **Quality and Security**. List every page below in the Services mega-menu under this group.

#### `/services/qa-testing` — QA and Software Testing
- **H1:** QA that protects every release
- **Angle:** A test approach that mixes exploratory judgement with repeatable checks, so a release is a decision, not a hope.
- **Cover:** Test strategy; critical-path cases; exploratory sessions; regression; device and browser coverage; defect reporting; a go/no-go note for release.
- **FAQs to answer:** Manual vs automated; when you start in a project; tools (Playwright and others); planning bands; working with our developers.
- **SEO title:** QA & Software Testing | Shipping Labs
- **Meta description:** A test strategy, critical-path coverage and release confidence for web and mobile products. QA from Shipping Labs, ready to sit in your pipeline.
- **Internal links:** /services/automation-testing, /services/mobile-app-testing, /services/performance-testing, /contact, /services

#### `/services/automation-testing` — Automation Testing
- **H1:** Automated tests that earn their keep in CI
- **Angle:** The smallest set of reliable UI, API and component tests that catch regressions — Playwright, and other tools when they fit — running on every merge.
- **Cover:** What to automate (and what not to); framework setup; critical-path UI tests; API tests; CI integration; flake hunting; documentation.
- **FAQs to answer:** Playwright vs Cypress or others; flake; how many tests you need; planning bands; adding tests to a repo that has none.
- **SEO title:** Automation Testing | Shipping Labs
- **Meta description:** Reliable Playwright (and similar) tests for the paths that matter, running in CI on every merge. Built and handed over by Shipping Labs.
- **Internal links:** /services/qa-testing, /services/ci-cd-services, /services/performance-testing, /contact, /services

#### `/services/performance-testing` — Performance Testing
- **H1:** Know how the product behaves before your users find out
- **Angle:** Load, stress and realistic journey tests with JMeter, k6 or similar, and a short list of fixes, not only a graph.
- **Cover:** Performance goals; scenarios; test data; execution; bottleneck analysis; recommended fixes; optional re-test after changes.
- **FAQs to answer:** When in the project to do this; production-like environments; planning bands; web vs API vs mobile.
- **SEO title:** Performance Testing | Shipping Labs
- **Meta description:** Load and stress tests with clear goals, bottleneck analysis and a short list of fixes. Performance testing from Shipping Labs.
- **Internal links:** /services/qa-testing, /services/cloud-cost-optimization, /services/web-application-development, /contact, /services

#### `/services/mobile-app-testing` — Mobile App Testing
- **H1:** Mobile testing on the devices and networks people actually use
- **Angle:** Functional, interruption, store-guideline and device coverage for iOS and Android, including the awkward cases: poor network, permissions, updates.
- **Cover:** Test plan; device and OS coverage; functional and interruption tests; store guideline checks; regression; a release recommendation.
- **FAQs to answer:** Device lab vs real devices; beta distribution; planning bands; automation on mobile; store review failures.
- **SEO title:** Mobile App Testing | Shipping Labs
- **Meta description:** iOS and Android testing on real devices and awkward conditions — poor network, permissions, updates — plus a clear release recommendation.
- **Internal links:** /services/mobile-app-development, /services/qa-testing, /services/automation-testing, /contact, /services

#### `/services/security-testing` — Security Testing
- **H1:** A focused security test, with findings you can fix
- **Angle:** A scoped assessment of the application — not a scare report — ending in prioritised issues and support to close the important ones.
- **Cover:** Scope and rules of engagement; review and testing; a findings report with severity; fix advice; optional re-test of closed issues.
- **FAQs to answer:** How this differs from VAPT or a full audit; environments you test; planning bands; handling of sensitive findings.
- **SEO title:** Security Testing | Shipping Labs
- **Meta description:** A scoped application security test with prioritised findings and help closing the important ones. Clear rules of engagement, then a written report.
- **Internal links:** /services/vapt-services, /services/application-security, /services/security-operations, /contact, /services

#### `/services/accessibility-testing` — Accessibility Testing
- **H1:** Accessibility testing against WCAG 2.2, in plain language
- **Angle:** A mix of automated checks and real keyboard, screen-reader and contrast work, plus a fix list your designers and engineers can use.
- **Cover:** Scope (pages or flows); automated and manual testing; WCAG 2.2 mapping; a prioritised fix list; re-test of critical issues; handover notes.
- **FAQs to answer:** Which WCAG level you aim for; legal claims (do not claim certification we cannot give); planning bands; design-system fixes vs one-off pages.
- **SEO title:** Accessibility Testing (WCAG 2.2) | Shipping Labs
- **Meta description:** WCAG 2.2 accessibility testing with keyboard, screen-reader and contrast checks, plus a fix list your team can actually use.
- **Internal links:** /services/ui-ux-design, /services/qa-testing, /free-website-audit, /contact, /services

#### `/services/cybersecurity-services` — Cybersecurity Services
- **H1:** Practical cybersecurity around the products we build and run
- **Angle:** A sensible baseline: access, dependencies, secrets, logging and a plan for incidents — sized to a product team, not a bank SOC we do not pretend to be.
- **Cover:** Risk and asset review; baseline controls; identity and secrets; dependency and patch posture; logging; a lightweight incident plan; recommendations for specialists when needed.
- **FAQs to answer:** Are you a full MSSP (no — be honest); when we refer out; planning bands; overlap with cloud security and SecOps.
- **SEO title:** Cybersecurity Services | Shipping Labs
- **Meta description:** Practical security baselines for product teams: access, secrets, dependencies, logging and a lightweight incident plan. Honest about scope.
- **Internal links:** /services/application-security, /services/cloud-security, /services/security-operations, /contact, /services

#### `/services/vapt-services` — VAPT
- **H1:** Vulnerability assessment and penetration testing, scoped and reported clearly
- **Angle:** An agreed scope, a test that respects production, and a report your engineers can work through — with a re-test of the important fixes.
- **Cover:** Scope and legal authorisation; assessment and penetration testing in the agreed window; evidence-based findings; fix advice; re-test of agreed items.
- **FAQs to answer:** Black box vs provided access; production impact; `[PLACEHOLDER: certifications, if any]`; planning bands; report format.
- **SEO title:** VAPT Services | Shipping Labs
- **Meta description:** Scoped vulnerability assessment and penetration testing, with a clear report, fix advice and a re-test of the important issues.
- **Internal links:** /services/security-testing, /services/application-security, /contact, /services

#### `/services/application-security` — Application Security
- **H1:** Build security into the application, not onto it at the end
- **Angle:** Threat modelling, secure review, SAST/DAST and API security work that changes how the product is built.
- **Cover:** Threat model for the first version or a critical flow; secure code review; pipeline checks; API security; dependency policy; developer notes.
- **FAQs to answer:** When to start; overlap with DevSecOps and VAPT; planning bands; training for our team.
- **SEO title:** Application Security | Shipping Labs
- **Meta description:** Threat modelling, secure review and API security work that changes how the product is built — not a report that arrives after launch.
- **Internal links:** /services/devsecops-services, /services/security-testing, /services/backend-api-development, /contact, /services

#### `/services/cloud-security` — Cloud Security
- **H1:** Harden the cloud account the product runs in
- **Angle:** Identity, network, logging, backups and a baseline that matches how you actually deploy, on AWS, Azure or GCP.
- **Cover:** Account review; identity and least privilege; network paths; logging and alerts; backup and recovery notes; a hardening list; optional implementation.
- **FAQs to answer:** Shared responsibility; existing landing zones; planning bands; incident support hours placeholder.
- **SEO title:** Cloud Security | Shipping Labs
- **Meta description:** Harden AWS, Azure or GCP: identity, network, logging, backups and a baseline that matches how you actually deploy. Security work by Shipping Labs.
- **Internal links:** /services/cloud-services, /services/devsecops-services, /services/cybersecurity-services, /contact, /services

#### `/services/security-operations` — Security Operations (SecOps)
- **H1:** A lightweight security operations rhythm for a product team
- **Angle:** Alerting, triage and a monthly posture review — sized honestly, with a clear line when a specialist SOC is the better fit.
- **Cover:** What to watch; alert routing; triage notes; a monthly posture review; incident playbooks; escalation rules.
- **FAQs to answer:** Are you a 24/7 SOC (do not claim this unless confirmed — default is no); hours placeholder; tools; cost placeholder.
- **SEO title:** Security Operations (SecOps) | Shipping Labs
- **Meta description:** A lightweight SecOps rhythm: alerting, triage and a monthly posture review, sized for a product team, with honest escalation limits.
- **Internal links:** /services/cybersecurity-services, /services/managed-cloud-services, /contact, /services

#### `/services/hipaa-compliance` — HIPAA Compliance
- **H1:** Healthcare software work with HIPAA in the scope, not as a slogan
- **Angle:** Design and engineering practices that support a HIPAA programme: access, audit logs, encryption, and a written view of what we handle vs what the client’s covered-entity obligations remain. We are not offering legal certification.
- **Cover:** Scope of ePHI in the product; access and audit; encryption in transit and at rest; hosting considerations; logging; documentation we can provide; recommended legal and BAA review by the client’s counsel.
- **FAQs to answer:** Do you ‘make us HIPAA certified’ (no — be precise); BAAs `[PLACEHOLDER: BAA policy]`; US-hosted data; planning bands; prior health work (link the patient portal case).
- **SEO title:** HIPAA-Conscious Product Development | Shipping Labs
- **Meta description:** Design and build healthcare software with access control, audit logs and encryption in the scope. Shipping Labs does not sell legal certification.
- **Internal links:** /case-studies/healthtech-patient-portal, /industries/healthcare, /services/gdpr-compliance, /contact, /services

#### `/services/gdpr-compliance` — GDPR Compliance
- **H1:** Product work that takes GDPR seriously
- **Angle:** Data mapping, lawful-basis notes, rights flows (export, delete), cookies and international transfers — built into the product, with legal review remaining the client’s responsibility.
- **Cover:** Data-map workshop; product implications (consent, rights, retention); implementation of rights flows; cookie and analytics advice; transfer notes for an India-based studio serving EU users; documentation; recommend counsel review.
- **FAQs to answer:** Are you offering legal advice (no); EU hosting; cookies; planning bands; DPDP overlap.
- **SEO title:** GDPR-Conscious Product Development | Shipping Labs
- **Meta description:** Build data maps, rights flows and cookie practices into your product. Shipping Labs helps with the software side; your counsel reviews the legal position.
- **Internal links:** /services/dpdp-compliance, /services/hipaa-compliance, /privacy-policy, /contact, /services

#### `/services/dpdp-compliance` — DPDP Act Compliance
- **H1:** Product work aligned with India’s DPDP Act
- **Angle:** Notice, consent, purpose limitation and rights flows designed into the software, with a clear line between engineering help and legal advice.
- **Cover:** Data and purpose map; notice and consent UX; rights flows; retention; vendor and transfer notes; documentation; recommend counsel review.
- **FAQs to answer:** Are you offering legal advice (no); how this sits with GDPR for mixed audiences; planning bands; who the data fiduciary is (the client, typically).
- **SEO title:** DPDP Act-Conscious Product Development | Shipping Labs
- **Meta description:** Design notice, consent and rights flows for India’s DPDP Act into your product. Shipping Labs handles the software; your counsel reviews the law.
- **Internal links:** /services/gdpr-compliance, /industries/government-public-sector, /privacy-policy, /contact, /services

### Cluster: Emerging Tech (`/services#emerging-tech`)

Mega-menu group label: **Emerging Tech**. List every page below in the Services mega-menu under this group.

#### `/services/blockchain-development` — Blockchain Development
- **H1:** Blockchain work only when the problem actually needs a shared ledger
- **Angle:** Careful product and technical discovery first. We will say when a database is the better answer. When a chain is justified, we build a focused, well-tested piece of it.
- **Cover:** Problem fit (including a ‘do not use a chain’ recommendation when that is honest); protocol choice; architecture; build; security review; deployment; handover.
- **FAQs to answer:** When not to use blockchain; which chains; audits (smart-contract audit is a related service); planning bands; custody and keys.
- **SEO title:** Blockchain Development | Shipping Labs
- **Meta description:** Blockchain software when a shared ledger is actually justified — and a clear no when it is not. Focused, tested builds from Shipping Labs.
- **Internal links:** /services/smart-contract-development, /services/dapp-development, /services/poc-development, /contact, /services

#### `/services/smart-contract-development` — Smart Contract Development and Audit
- **H1:** Smart contracts that are small, tested and reviewed before they hold value
- **Angle:** Solidity or Rust contracts with tests, a review, and a clear deployment plan. Treat audit as a discipline, and recommend an independent audit before significant value is at risk.
- **Cover:** Specification; implementation; automated tests; internal review; recommended independent audit before mainnet value; deployment and key management notes.
- **FAQs to answer:** Do you audit third-party contracts; independent vs internal review; planning bands; chains; upgrade patterns.
- **SEO title:** Smart Contract Development & Audit | Shipping Labs
- **Meta description:** Small, tested Solidity or Rust contracts, with an internal review and a recommendation for an independent audit before they hold real value.
- **Internal links:** /services/blockchain-development, /services/dapp-development, /services/defi-development, /contact, /services

#### `/services/dapp-development` — dApp Development
- **H1:** dApps with a product experience that people can finish
- **Angle:** The interface, wallet connection, contract integration and the boring failure states (rejected tx, wrong network) that make a dApp usable.
- **Cover:** User journeys; wallet UX; contract integration; frontend; testing across failure states; deployment; handover.
- **FAQs to answer:** Which wallets and chains; Web2 fallback; planning bands; relationship to the smart contracts.
- **SEO title:** dApp Development | Shipping Labs
- **Meta description:** Usable dApps: wallet connection, contract integration and the failure states people actually hit. Designed and built by Shipping Labs.
- **Internal links:** /services/smart-contract-development, /services/web-application-development, /contact, /services

#### `/services/defi-development` — DeFi Development
- **H1:** DeFi features with risk called out in the scope
- **Angle:** Protocols and product features around lending, swapping or on-chain markets, with testing, reviews and an honest word on financial and technical risk. We are not a financial advisor.
- **Cover:** Product and risk framing; architecture; contracts and frontend; tests and review; monitoring; a recommended independent audit before real deposits.
- **FAQs to answer:** Regulatory caution (we are not giving financial advice; clients need their own counsel); audits; planning bands; which primitives you start with.
- **SEO title:** DeFi Development | Shipping Labs
- **Meta description:** DeFi features built with tests, reviews and risk called out in the scope. Shipping Labs is not a financial advisor; counsel and independent audits remain essential.
- **Internal links:** /services/smart-contract-development, /services/crypto-wallet-development, /contact, /services

#### `/services/crypto-wallet-development` — Crypto Wallet Development
- **H1:** Wallets designed around keys, recovery and a calm UX
- **Angle:** Custodial or non-custodial wallet features, with key handling, recovery and a product experience that does not hide risk behind jargon.
- **Cover:** Custody model; key and recovery design; supported chains and assets; transaction UX; security review; testing; store or web launch.
- **FAQs to answer:** Custodial vs non-custodial; regulatory notes (counsel required); planning bands; audits.
- **SEO title:** Crypto Wallet Development | Shipping Labs
- **Meta description:** Custodial or non-custodial wallet features with careful key handling, recovery and a calm transaction UX. Security review is part of the scope.
- **Internal links:** /services/crypto-exchange-development, /services/blockchain-development, /contact, /services

#### `/services/crypto-exchange-development` — Crypto Exchange Development
- **H1:** Exchange and brokerage products, built in phases
- **Angle:** Matching, wallets, KYC hooks and operations for a first regulated-aware slice — with a clear statement that licensing is the client’s responsibility.
- **Cover:** Product slice (what a v1 can honestly include); architecture; wallets and ledger; KYC/AML hooks; operations tools; security; phased launch.
- **FAQs to answer:** Licensing (we do not provide it); liquidity (we do not promise it); planning bands; custody partners.
- **SEO title:** Crypto Exchange Development | Shipping Labs
- **Meta description:** A phased exchange or brokerage product: ledger, wallets, KYC hooks and operations. Licensing and liquidity remain the client’s responsibility.
- **Internal links:** /services/crypto-wallet-development, /services/fintech, /industries/fintech, /contact, /services

#### `/services/nft-marketplace-development` — NFT Marketplace Development
- **H1:** NFT marketplaces with the unglamorous parts in the scope
- **Angle:** Minting, listings, royalties and wallet UX, plus moderation, fees and the failure cases. Honest about whether this product should exist.
- **Cover:** Product fit discussion; contracts; marketplace UX; fees and royalties; moderation tools; testing; launch.
- **FAQs to answer:** Which chains; gas and fees; planning bands; whether a marketplace is the right product (we will say no).
- **SEO title:** NFT Marketplace Development | Shipping Labs
- **Meta description:** NFT marketplace builds with minting, listings, royalties, fees and moderation in the scope — and an honest conversation about whether to build one.
- **Internal links:** /services/dapp-development, /services/marketplace-development, /contact, /services

#### `/services/iot-development` — IoT Development
- **H1:** IoT products that include the device, the connection and the software people use
- **Angle:** Firmware or device integration, connectivity, a backend, and the companion app or dashboard — with a first slice you can trial in the field.
- **Cover:** Device and connectivity choices; firmware or integration; cloud ingestion; dashboards or companion apps; OTA if needed; field trial plan; handover.
- **FAQs to answer:** Hardware we do or do not design (be honest: software and integration first; `[PLACEHOLDER: hardware design capability]`); protocols; planning bands; offline behaviour.
- **SEO title:** IoT Development | Shipping Labs
- **Meta description:** Device integration, connectivity, cloud ingestion and the companion app or dashboard, with a field-trial slice in the scope.
- **Internal links:** /services/wearable-app-development, /industries/consumer-electronics, /industries/manufacturing, /contact, /services

#### `/services/ar-vr-development` — AR/VR Development
- **H1:** AR and VR experiences with a tight job to do
- **Angle:** Focused experiences for Quest, Vision Pro, iOS or Android — a short, tested journey, not a vague ‘metaverse presence’.
- **Cover:** Use-case cut; platform choice; interaction design; 3D/content approach; build; device testing; distribution; a plan for the next experience.
- **FAQs to answer:** Which headsets; content production; planning bands; when a 3D web view is enough.
- **SEO title:** AR/VR Development | Shipping Labs
- **Meta description:** Focused AR and VR experiences for Quest, Vision Pro, iOS or Android — a short, tested journey, designed and built by Shipping Labs.
- **Internal links:** /services/metaverse-development, /hire-developers/hire-ar-vr-developers, /contact, /services

#### `/services/metaverse-development` — Metaverse Development
- **H1:** Shared 3D spaces only when there is a real audience and a job to do
- **Angle:** We will challenge a vague ‘we need a metaverse’. When a shared 3D space is justified (training, events, a product configurator), we scope a first experience and build that.
- **Cover:** Problem fit; platform choice; a first-experience scope; avatars or objects as needed; backend; testing; distribution.
- **FAQs to answer:** When not to build this; platforms; planning bands; content effort.
- **SEO title:** Metaverse Development | Shipping Labs
- **Meta description:** Shared 3D spaces for a real job — training, events, configurators — with a tightly scoped first experience. We will challenge a vague brief.
- **Internal links:** /services/ar-vr-development, /services/game-development, /contact, /services

#### `/services/game-development` — Game Development
- **H1:** Games and game-like product experiences with a playable first slice
- **Angle:** A vertical slice, a production plan, and honest talk about content cost. We will not pretend a live-ops studio exists if it does not.
- **Cover:** Concept and scope of a vertical slice; design; production plan; build; playtests; a recommendation on what a first commercial release can be.
- **FAQs to answer:** Genres; engines (Unity and others); live ops `[PLACEHOLDER: live-ops capability]`; planning bands; content vs engineering cost.
- **SEO title:** Game Development | Shipping Labs
- **Meta description:** A playable first slice, a production plan and an honest view of content cost. Game and game-like product work from Shipping Labs.
- **Internal links:** /services/mobile-game-development, /services/ar-vr-development, /contact, /services

#### `/services/mobile-game-development` — Mobile Game Development
- **H1:** Mobile games with a tight loop and a realistic live plan
- **Angle:** Unity or similar, a playable slice, store submission, and a clear word on what it takes to operate the game after launch.
- **Cover:** Loop and slice; production; build; soft-launch or test plan; store submission; a post-launch plan the client can actually staff.
- **FAQs to answer:** Unity; iOS and Android; ads or IAP (implementation, not growth guarantees); planning bands; live ops placeholder.
- **SEO title:** Mobile Game Development | Shipping Labs
- **Meta description:** Mobile games with a tight loop, a playable slice and a realistic post-launch plan. Unity and store submission with Shipping Labs.
- **Internal links:** /services/game-development, /services/mobile-app-development, /contact, /services

## Part 2 checklist

When this part is done, all 100 service pages listed above exist, each following the service template, with unique copy, one H1, the given SEO title and meta description, FAQs, schema, a trust bar and a path to `/contact`. The `/services` index and the Services mega-menu list every cluster and every slug. Do not change the home page. Do not add a blog.

End of Part 2. Continue with Part 3 for industries, digital transformation and app solutions.
