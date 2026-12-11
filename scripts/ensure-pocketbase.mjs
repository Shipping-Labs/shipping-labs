/**
 * Downloads the PocketBase binary for the current platform (linux_amd64 on Hostinger builds).
 * Skips when apps/pocketbase/pocketbase already exists.
 *
 * Repo pins Horizons PocketBase 0.42.3 for local dev; that build is not on GitHub releases,
 * so CI/production falls back to the latest published open-source release.
 */
import { chmodSync, createWriteStream, existsSync, mkdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { pipeline } from 'node:stream/promises';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.join(scriptDir, '..');
const pbDir = path.join(repoRoot, 'apps/pocketbase');
const binPath = path.join(pbDir, 'pocketbase');

if (existsSync(binPath)) {
	console.log('[ensure-pocketbase] binary already present');
	process.exit(0);
}

const pinnedVersion = readFileSync(path.join(pbDir, '.pocketbase-version'), 'utf8').trim();
const platform =
	process.platform === 'darwin'
		? process.arch === 'arm64'
			? 'darwin_arm64'
			: 'darwin_amd64'
		: process.platform === 'linux'
			? process.arch === 'arm64'
				? 'linux_arm64'
				: 'linux_amd64'
			: null;

if (!platform) {
	console.error(`[ensure-pocketbase] unsupported platform: ${process.platform} ${process.arch}`);
	process.exit(1);
}

async function resolveFallbackVersion() {
	const response = await fetch('https://api.github.com/repos/pocketbase/pocketbase/releases/latest');
	if (!response.ok) return '0.40.6';
	const json = await response.json();
	const tag = typeof json.tag_name === 'string' ? json.tag_name.replace(/^v/, '') : '0.40.6';
	return tag;
}

async function tryDownload(version) {
	const url = `https://github.com/pocketbase/pocketbase/releases/download/v${version}/pocketbase_${version}_${platform}.zip`;
	const zipPath = path.join(pbDir, `pocketbase_${version}_${platform}.zip`);

	console.log(`[ensure-pocketbase] trying ${url}`);
	const response = await fetch(url);

	if (!response.ok || !response.body) {
		return false;
	}

	await pipeline(response.body, createWriteStream(zipPath));
	execFileSync('unzip', ['-o', zipPath, 'pocketbase', '-d', pbDir], { stdio: 'inherit' });
	// Hostinger publish can drop the execute bit; enforce on every build.
	chmodSync(binPath, 0o755);
	execFileSync('chmod', ['+x', binPath], { stdio: 'inherit' });
	console.log(`[ensure-pocketbase] installed pocketbase v${version}`);
	return true;
}

mkdirSync(pbDir, { recursive: true });

const fallbackVersion = await resolveFallbackVersion();
const candidates = [...new Set([pinnedVersion, fallbackVersion])];

for (const version of candidates) {
	if (await tryDownload(version)) {
		process.exit(0);
	}
}

console.error('[ensure-pocketbase] could not download pocketbase for any known version');
process.exit(1);