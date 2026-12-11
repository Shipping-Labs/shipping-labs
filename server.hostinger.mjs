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
			console.warn(`[hostinger] pocketbase data dir unavailable (${dir})`, error);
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

function startPocketBase() {
	if (!fs.existsSync(pbBin)) {
		console.warn('[hostinger] PocketBase binary missing — run `node scripts/ensure-pocketbase.mjs` at build time');
		return;
	}

	try {
		fs.chmodSync(pbBin, 0o755);
		fs.accessSync(pbBin, fs.constants.X_OK);
	} catch (error) {
		console.error('[hostinger] PocketBase binary is not executable — inquiries API disabled', error);
		return;
	}

	const pocketbaseDataDir = resolvePocketBaseDataDir();
	if (!pocketbaseDataDir) {
		console.error('[hostinger] no writable PocketBase data directory — inquiries API disabled');
		return;
	}

	try {
		pocketbaseProcess = spawn(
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
		return;
	}

	pocketbaseProcess.on('error', error => {
		console.error('[hostinger] PocketBase process error', error);
		pocketbaseProcess = null;
	});

	pocketbaseProcess.stdout?.on('data', chunk => {
		console.log(`[pocketbase] ${chunk.toString().trimEnd()}`);
	});
	pocketbaseProcess.stderr?.on('data', chunk => {
		console.error(`[pocketbase] ${chunk.toString().trimEnd()}`);
	});
	pocketbaseProcess.on('exit', code => {
		console.error(`[pocketbase] process exited with code ${code ?? 'null'}`);
		pocketbaseProcess = null;
	});

	console.log(`[hostinger] pocketbase starting at http://${pocketbaseHost}:${pocketbasePort} (data: ${pocketbaseDataDir})`);
}

function stopPocketBase() {
	if (pocketbaseProcess && !pocketbaseProcess.killed) {
		pocketbaseProcess.kill('SIGTERM');
	}
}

function proxyPocketBase(req, res) {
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
		if (!res.headersSent) {
			res.status(502).type('text/plain').send('Inquiry service unavailable. Try again in a moment.');
		}
	});

	req.pipe(upstream);
}

// PocketBase can boot in parallel; Hostinger only requires the HTTP server to listen quickly.
startPocketBase();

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