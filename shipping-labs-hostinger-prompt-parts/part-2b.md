# PART 2B of 5 — Service pages (clusters 6–10)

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

## Part 2B checklist

When 2A and 2B are done, all 100 service pages exist, the `/services` index and the Services mega-menu list every cluster and slug, and each page is unique and comprehensive. Do not change the home page. Do not add a blog.

End of Part 2. Continue with Part 3 for industries, digital transformation and app solutions.
