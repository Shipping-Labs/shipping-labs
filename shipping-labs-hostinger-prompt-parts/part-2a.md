# PART 2A of 5 — Service pages (clusters 1–5)

Continue the Shipping Labs website build for https://shipping-labs.in/. Follow every rule from Part 1. Recap:

- Do **not** change the home page at `/`. Do **not** add a blog or a Products menu.
- Do not invent client counts, ratings, prices, phone numbers, or testimonials. Use `[PLACEHOLDER: …]` tokens from Part 1.
- Voice: direct, calm, specific, founder-to-founder. Scope first. Code in the client’s repository.
- Trust promises: NDA on request; the client owns the IP and the repo; reply within one business day; written estimate within 48 hours of enough detail.
- Planning bands only: $10k–$25k, $25k–$50k, $50k–$100k, $100k+.
- One H1 per page. Unique SEO title and meta. FAQPage, Service, BreadcrumbList and Organization schema as in Part 1.
- Every service page uses this template. Write 700–1,200 words of unique body copy (not counting the FAQ). Do not clone paragraphs across pages with only the service name changed.
- Primary CTA: Book a consultation → `/contact`. Sticky CTA on long pages. Short or full lead form as in Part 1.

### Service page template

1. **Breadcrumb** — Home > Services > [Service name]. BreadcrumbList schema.
2. **Hero** — the unique H1, two or three sentences of promise (use the angle), primary button “Book a consultation”, secondary “What’s included” or “See planning bands”.
3. **What’s included / parts list** — expand the Cover list into short labels and one-line explanations.
4. **Definition** — plain English, who it is for, primary search phrase in the first paragraph.
5. **At a glance** — four benefits, no fake metrics.
6. **Capabilities** — 5–8 numbered capabilities, with links where useful.
7. **What you get** — deliverables list or table.
8. **How we deliver** — Consultation → Written scope → Build → Handover, plus service-specific stages.
9. **Example use cases** — four recognisable situations. No invented named clients.
10. **Stack and methods** — real tools; no invented partnership badges.
11. **Related services** — the Internal links list, plus `/services`.
12. **FAQ** — 5–8 questions, always including cost (point to `/pricing` and a calculator if useful) and IP/ownership. Cover the FAQ themes listed. FAQPage schema.
13. **Trust bar** — NDA; IP and repo; one-business-day reply; 48-hour estimate.
14. **Closing CTA** — service-specific invitation, short form (Name, Email, Short message) or button to `/contact`.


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

## Part 2A checklist

Create every service page in the five clusters above. Then continue with Part 2B for the remaining five clusters. Do not change the home page. Do not add a blog.
