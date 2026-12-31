/**
 * Hostinger Node.js entry: must call listen() within ~3s (no require.main guard).
 * Starts PocketBase locally and proxies /api/pb → PocketBase HTTP API.
 */
import compression from 'compression';
import express from 'express';
import morgan from 'morgan';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http, { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const appRoot = path.dirname(fileURLToPath(import.meta.url));
const buildDirectory = path.join(appRoot, 'dist/apps/web');
const clientDirectory = path.join(buildDirectory, 'client');
const serverEntry = pathToFileURL(path.join(buildDirectory, 'server/index.js')).href;
const pbCwd = path.join(appRoot, 'apps/pocketbase');
const pbBin = path.join(pbCwd, 'pocketbase');

const port = Number(process.env.PORT ?? 3000);
const host = process.env.HOST ?? '::';
const pocketbaseHost = process.env.POCKETBASE_HOST ?? '127.0.0.1';
const pocketbasePort = Number(process.env.POCKETBASE_PORT ?? 8090);
function resolvePocketBaseDataDir() {
	const candidates = [
		process.env.POCKETBASE_DATA_DIR,
		path.resolve(appRoot, '../../private/pb_data'),
		path.join(appRoot, 'pb_data'),
		path.join(pbCwd, 'pb_data'),
	].filter(dir => Boolean(dir));

	for (const dir of candidates) {
		try {
			fs.mkdirSync(dir, { recursive: true });
			fs.accessSync(dir, fs.constants.W_OK);
			return dir;
		} catch (error) {
			console.warn(`[hostinger] pocketbase data dir unavailable (${dir}): ${error?.code ?? error}`);
		}
	}

	return null;
}

process.env.NODE_ENV ??= 'production';

// Hostinger can route Node's outgoing HTTP through an env proxy (HTTP_PROXY + NODE_USE_ENV_PROXY),
// which cannot reach 127.0.0.1 here. Talk to the local PocketBase directly, never via a proxy.
for (const key of ['NO_PROXY', 'no_proxy']) {
	const current = process.env[key] ? `${process.env[key]},` : '';
	process.env[key] = `${current}127.0.0.1,localhost,::1`;
}
const localAgent = new http.Agent({ keepAlive: true });
const proxyEnvVars = ['HTTP_PROXY', 'HTTPS_PROXY', 'http_proxy', 'https_proxy', 'NODE_USE_ENV_PROXY'].filter(k => process.env[k]);
if (proxyEnvVars.length) console.log(`[hostinger] proxy env present (${proxyEnvVars.join(', ')}); local PocketBase calls bypass it`);
process.env.POCKETBASE_URL ??= `http://${pocketbaseHost}:${pocketbasePort}`;

const app = express();
const httpServer = createServer(app);

app.disable('x-powered-by');

/** @type {import('node:child_process').ChildProcess | null} */
let pocketbaseProcess = null;
let stopping = false;
let restartDelayMs = 1000;
let restartTimer = null;
let lastHealthyAt = 0;
let lastHealthError = '';
/** @type {Promise<boolean> | null} */
let ensuring = null;
/** @type {string | null | undefined} */
let pocketbaseDataDir;

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

/** True when something on the PocketBase port answers /api/health with 200. */
function pocketBaseHealthy(timeoutMs = 800) {
	return new Promise(resolve => {
		const request = http.get(
			{ hostname: pocketbaseHost, port: pocketbasePort, path: '/api/health', timeout: timeoutMs, agent: localAgent },
			response => {
				response.resume();
				if (response.statusCode !== 200) lastHealthError = `HTTP ${response.statusCode}`;
				resolve(response.statusCode === 200);
			},
		);
		request.on('timeout', () => request.destroy(new Error('timeout')));
		request.on('error', error => {
			lastHealthError = error?.code ?? error?.message ?? String(error);
			resolve(false);
		});
	});
}

/**
 * Hostinger's lsnode stops this Node process when idle and starts a new one on the next
 * request. A PocketBase left over from an earlier process can still hold the port, so a
 * fresh spawn would die with "address already in use". Reuse a healthy one instead.
 */
function spawnPocketBase() {
	if (!fs.existsSync(pbBin)) {
		console.warn('[hostinger] PocketBase binary missing — run `node scripts/ensure-pocketbase.mjs` at build time');
		return false;
	}

	try {
		fs.chmodSync(pbBin, 0o755);
		fs.accessSync(pbBin, fs.constants.X_OK);
	} catch (error) {
		console.error('[hostinger] PocketBase binary is not executable — inquiries API disabled', error);
		return false;
	}

	if (pocketbaseDataDir === undefined) pocketbaseDataDir = resolvePocketBaseDataDir();
	if (!pocketbaseDataDir) {
		console.error('[hostinger] no writable PocketBase data directory — inquiries API disabled');
		return false;
	}

	let child;
	try {
		child = spawn(
			pbBin,
			[
				'serve',
				`--http=${pocketbaseHost}:${pocketbasePort}`,
				`--dir=${pocketbaseDataDir}`,
				'--migrationsDir=./pb_migrations',
				'--hooksDir=./pb_hooks',
				'--hooksWatch=false',
				'--encryptionEnv=PB_ENCRYPTION_KEY',
			],
			{ cwd: pbCwd, env: process.env, stdio: ['ignore', 'pipe', 'pipe'] },
		);
	} catch (error) {
		console.error('[hostinger] PocketBase failed to spawn', error);
		return false;
	}

	pocketbaseProcess = child;
	child.on('error', error => {
		console.error('[hostinger] PocketBase process error', error);
		if (pocketbaseProcess === child) pocketbaseProcess = null;
	});
	child.stdout?.on('data', chunk => console.log(`[pocketbase] ${chunk.toString().trimEnd()}`));
	child.stderr?.on('data', chunk => console.error(`[pocketbase] ${chunk.toString().trimEnd()}`));
	child.on('exit', code => {
		if (pocketbaseProcess === child) pocketbaseProcess = null;
		if (stopping) return;
		console.error(`[pocketbase] process exited with code ${code ?? 'null'}; checking again in ${restartDelayMs} ms`);
		scheduleRestart();
	});

	console.log(`[hostinger] pocketbase starting at http://${pocketbaseHost}:${pocketbasePort} (data: ${pocketbaseDataDir})`);
	return true;
}

function scheduleRestart() {
	if (restartTimer || stopping) return;
	restartTimer = setTimeout(() => {
		restartTimer = null;
		void ensurePocketBase();
	}, restartDelayMs);
	restartDelayMs = Math.min(restartDelayMs * 2, 30_000);
}

/**
 * Makes sure one healthy PocketBase answers on the port: reuses a running one, otherwise
 * starts it and waits until it is ready. Concurrent callers share one attempt.
 */
function ensurePocketBase(waitMs = 15_000) {
	if (Date.now() - lastHealthyAt < 5_000) return Promise.resolve(true);
	if (ensuring) return ensuring;

	ensuring = (async () => {
		if (await pocketBaseHealthy()) {
			if (!pocketbaseProcess) console.log('[hostinger] pocketbase already running on the port; reusing it');
			return markHealthy();
		}

		if (!pocketbaseProcess && !spawnPocketBase()) return false;

		const deadline = Date.now() + waitMs;
		while (Date.now() < deadline) {
			await sleep(250);
			if (await pocketBaseHealthy()) return markHealthy();
			// Our child died (e.g. the port was taken); a leftover instance may still answer.
			if (!pocketbaseProcess && (await pocketBaseHealthy())) return markHealthy();
		}
		console.error(`[hostinger] pocketbase did not become healthy in time (last health check: ${lastHealthError || 'no answer'})`);
		return false;
	})().finally(() => {
		ensuring = null;
	});

	return ensuring;
}

function markHealthy() {
	lastHealthyAt = Date.now();
	restartDelayMs = 1000;
	return true;
}

function stopPocketBase() {
	stopping = true;
	if (restartTimer) clearTimeout(restartTimer);
	if (pocketbaseProcess && !pocketbaseProcess.killed) {
		pocketbaseProcess.kill('SIGTERM');
	}
}

const MAX_PROXY_BODY = 2 * 1024 * 1024;

function readBody(req) {
	return new Promise((resolve, reject) => {
		const chunks = [];
		let size = 0;
		req.on('data', chunk => {
			size += chunk.length;
			if (size > MAX_PROXY_BODY) {
				reject(Object.assign(new Error('body too large'), { status: 413 }));
				req.destroy();
				return;
			}
			chunks.push(chunk);
		});
		req.on('end', () => resolve(Buffer.concat(chunks)));
		req.on('error', reject);
	});
}

function forward(req, res, body) {
	return new Promise((resolve, reject) => {
		const targetPath = req.originalUrl.replace(/^\/api\/pb/, '') || '/';
		const headers = { ...req.headers, host: `${pocketbaseHost}:${pocketbasePort}` };
		delete headers['transfer-encoding'];
		headers['content-length'] = String(body.length);

		const upstream = http.request(
			{ hostname: pocketbaseHost, port: pocketbasePort, path: targetPath, method: req.method, headers, agent: localAgent },
			proxyRes => {
				res.writeHead(proxyRes.statusCode ?? 502, proxyRes.headers);
				proxyRes.pipe(res);
				proxyRes.on('end', resolve);
				proxyRes.on('error', resolve);
			},
		);
		upstream.on('error', reject);
		upstream.end(body);
	});
}

function unavailable(res) {
	if (!res.headersSent) res.status(502).type('text/plain').send('Inquiry service unavailable. Try again in a moment.');
}

async function proxyPocketBase(req, res) {
	let body;
	try {
		body = await readBody(req);
	} catch (error) {
		if (!res.headersSent) res.status(error?.status ?? 400).type('text/plain').send('Bad request.');
		return;
	}

	// Wait (briefly) for PocketBase instead of failing while it boots or restarts.
	if (!(await ensurePocketBase(8_000))) return unavailable(res);

	try {
		await forward(req, res, body);
	} catch (error) {
		// Connection failed before any response: PocketBase just went away. Bring it back, retry once.
		console.error('[hostinger] pocketbase proxy error; retrying once', error?.code ?? error);
		lastHealthyAt = 0;
		if (res.headersSent || !(await ensurePocketBase(8_000))) return unavailable(res);
		try {
			await forward(req, res, body);
		} catch (retryError) {
			console.error('[hostinger] pocketbase proxy retry failed', retryError?.code ?? retryError);
			unavailable(res);
		}
	}
}

// PocketBase can boot in parallel; Hostinger only requires the HTTP server to listen quickly.
void ensurePocketBase();

httpServer.listen(port, host, () => {
	console.log(`[hostinger] listening on http://${host}:${port}`);
});

const { app: reactRouterApp, realtime } = await import(serverEntry);

app.use('/api/pb', (req, res) => {
	proxyPocketBase(req, res);
});

app.use(compression());
app.use('/assets', express.static(path.join(clientDirectory, 'assets'), { immutable: true, maxAge: '1y' }));
app.use(express.static(clientDirectory, { maxAge: '1h' }));
app.use(morgan('tiny'));
app.use(reactRouterApp);

httpServer.on('upgrade', (request, socket, head) => {
	if (request.url?.startsWith('/api/pb/')) {
		socket.end('HTTP/1.1 404 Not Found\r\nConnection: close\r\n\r\n');
		return;
	}

	try {
		if (!realtime.handleUpgrade({ request, socket, head })) {
			socket.end('HTTP/1.1 404 Not Found\r\nConnection: close\r\n\r\n');
		}
	} catch (error) {
		console.error('[hostinger] websocket upgrade failed', error);
		socket.destroy();
	}
});

for (const signal of ['SIGTERM', 'SIGINT']) {
	process.once(signal, () => {
		stopPocketBase();
		realtime.close({ reason: 'server stopping' });
		httpServer.close();
		httpServer.closeAllConnections();
	});
}