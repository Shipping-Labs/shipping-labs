#!/usr/bin/env node
/**
 * Sync catalog experience fields into services.json from TS copy modules.
 * From repo root: pnpm --filter web exec tsx scripts/sync-service-experience-to-json.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { SERVICE_SLUG_COPY } from '../src/data/catalog/flagships/service-copy/index.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const servicesPath = join(root, 'src/data/catalog/services.json');

const services = JSON.parse(readFileSync(servicesPath, 'utf8'));
let touched = 0;

for (const page of services) {
	const copy = SERVICE_SLUG_COPY[page.slug];
	if (!copy) continue;

	page.navTitle = copy.meta.navTitle;
	page.h1 = copy.hero.h1;
	page.seoTitle = copy.meta.seoTitle;
	page.metaDescription = copy.meta.metaDescription;
	page.overview = copy.hero.lede;
	page.angle = copy.hero.sub;
	page.faqs = copy.faqs;
	page.experienceId = 'catalog-standard';
	page.contentSource = 'shipping-labs';
	touched++;
}

writeFileSync(servicesPath, `${JSON.stringify(services, null, 2)}\n`);
console.log(`Synced ${touched} service pages from SERVICE_SLUG_COPY.`);