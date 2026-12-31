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
/** @type {Promise<boolean> | null} */
let ensuring = null;
/** @type {string | null | undefined} */
let pocketbaseDataDir;

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

/** True when something on the PocketBase port answers /api/health with 200. */
function pocketBaseHealthy(timeoutMs = 800) {
	return new Promise(resolve => {
		const request = http.get(
			{ hostname: pocketbaseHost, port: pocketbasePort, path: '/api/health', timeout: timeoutMs },
			response => {
				response.resume();
				resolve(response.statusCode === 200);
			},
		);
		request.on('timeout', () => request.destroy());
		request.on('error', () => resolve(false));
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
		console.error('[hostinger] pocketbase did not become healthy in time');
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

async function proxyPocketBase(req, res) {
	// Wait (briefly) for PocketBase instead of failing while it boots or restarts.
	const ready = await ensurePocketBase(8_000);
	if (!ready) {
		res.status(502).type('text/plain').send('Inquiry service unavailable. Try again in a moment.');
		return;
	}

	const targetPath = req.originalUrl.replace(/^\/api\/pb/, '') || '/';

	const upstream = http.request(
		{
			hostname: pocketbaseHost,
			port: pocketbasePort,
			path: targetPath,
			method: req.method,
			headers: {
				...req.headers,
				host: `${pocketbaseHost}:${pocketbasePort}`,
			},
		},
		proxyRes => {
			res.writeHead(proxyRes.statusCode ?? 502, proxyRes.headers);
			proxyRes.pipe(res);
		},
	);

	upstream.on('error', error => {
		console.error('[hostinger] pocketbase proxy error', error);
		lastHealthyAt = 0;
		void ensurePocketBase();
		if (!res.headersSent) {
			res.status(502).type('text/plain').send('Inquiry service unavailable. Try again in a moment.');
		}
	});

	req.pipe(upstream);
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