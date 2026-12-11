type CalendlyApi = {
	initPopupWidget: (options: { url: string }) => void;
};

declare global {
	interface Window {
		Calendly?: CalendlyApi;
	}
}

const WIDGET_JS = 'https://assets.calendly.com/assets/external/widget.js';
const WIDGET_CSS = 'https://assets.calendly.com/assets/external/widget.css';

let assetsPromise: Promise<void> | null = null;

function loadCalendlyAssets(): Promise<void> {
	if (typeof document === 'undefined') return Promise.resolve();
	if (window.Calendly) return Promise.resolve();
	if (assetsPromise) return assetsPromise;

	assetsPromise = new Promise((resolve, reject) => {
		if (!document.querySelector(`link[href="${WIDGET_CSS}"]`)) {
			const link = document.createElement('link');
			link.rel = 'stylesheet';
			link.href = WIDGET_CSS;
			document.head.appendChild(link);
		}

		const existing = document.querySelector(`script[src="${WIDGET_JS}"]`);
		if (existing) {
			existing.addEventListener('load', () => resolve(), { once: true });
			existing.addEventListener('error', () => reject(new Error('Calendly script failed')), { once: true });
			return;
		}

		const script = document.createElement('script');
		script.src = WIDGET_JS;
		script.async = true;
		script.onload = () => resolve();
		script.onerror = () => reject(new Error('Calendly script failed'));
		document.head.appendChild(script);
	});

	return assetsPromise;
}

export async function openCalendlyPopup(schedulingUrl: string): Promise<void> {
	await loadCalendlyAssets();
	if (!window.Calendly) {
		throw new Error('Calendly unavailable');
	}
	window.Calendly.initPopupWidget({ url: schedulingUrl });
}