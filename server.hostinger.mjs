/**
 * Hostinger Node.js entry: must call listen() within ~3s (no require.main guard).
 * React Router’s built server/index.js only exports Express + realtime — server.ts is not loadable via require().
 */
import compression from 'compression';
import express from 'express';
import morgan from 'morgan';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const appRoot = path.dirname(fileURLToPath(import.meta.url));
const buildDirectory = path.join(appRoot, 'dist/apps/web');
const clientDirectory = path.join(buildDirectory, 'client');
const serverEntry = pathToFileURL(path.join(buildDirectory, 'server/index.js')).href;

const port = Number(process.env.PORT ?? 3000);
const host = process.env.HOST ?? '::';

process.env.NODE_ENV ??= 'production';

const app = express();
const httpServer = createServer(app);

app.disable('x-powered-by');

httpServer.listen(port, host, () => {
	console.log(`[hostinger] listening on http://${host}:${port}`);
});

const { app: reactRouterApp, realtime } = await import(serverEntry);

app.use(compression());
app.use('/assets', express.static(path.join(clientDirectory, 'assets'), { immutable: true, maxAge: '1y' }));
app.use(express.static(clientDirectory, { maxAge: '1h' }));
app.use(morgan('tiny'));
app.use(reactRouterApp);

httpServer.on('upgrade', (request, socket, head) => {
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
		realtime.close({ reason: 'server stopping' });
		httpServer.close();
		httpServer.closeAllConnections();
	});
}