import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

type RibbonSpec = {
	phase: number;
	speed: number;
	baseY: number;
	amp: number;
	width: number;
	hueShift: number;
};

const RIBBONS: RibbonSpec[] = [
	{ phase: 0, speed: 0.42, baseY: 0.38, amp: 0.2, width: 56, hueShift: 0 },
	{ phase: 2.1, speed: 0.34, baseY: 0.48, amp: 0.16, width: 44, hueShift: 35 },
	{ phase: 4.2, speed: 0.28, baseY: 0.58, amp: 0.12, width: 36, hueShift: -25 },
];

function drawRibbonPath(
	ctx: CanvasRenderingContext2D,
	w: number,
	h: number,
	spec: RibbonSpec,
	time: number,
) {
	const segments = 96;
	const travel = time * spec.speed + spec.phase;

	ctx.beginPath();
	for (let i = 0; i <= segments; i++) {
		const u = i / segments;
		const x = u * w * 1.15 - w * 0.06;
		const wave =
			Math.sin(u * Math.PI * 2.4 + travel) * spec.amp +
			Math.sin(u * Math.PI * 5.5 - travel * 0.65) * spec.amp * 0.35;
		const y = h * spec.baseY + wave * h;
		if (i === 0) ctx.moveTo(x, y);
		else ctx.lineTo(x, y);
	}

	const grad = ctx.createLinearGradient(0, h * 0.2, w, h * 0.85);
	const pulse = Math.sin(time * 0.55) * 18;
	grad.addColorStop(0, `hsla(${210 + spec.hueShift}, 88%, 62%, 0)`);
	grad.addColorStop(0.28, `hsla(${142 + pulse + spec.hueShift}, 82%, 52%, 0.5)`);
	grad.addColorStop(0.48, `hsla(${195 + spec.hueShift}, 92%, 58%, 0.62)`);
	grad.addColorStop(0.62, `hsla(${268 + spec.hueShift}, 78%, 55%, 0.48)`);
	grad.addColorStop(0.82, `hsla(${320 + pulse * 0.5}, 70%, 52%, 0.35)`);
	grad.addColorStop(1, `hsla(${220 + spec.hueShift}, 88%, 62%, 0)`);

	ctx.strokeStyle = grad;
	ctx.lineWidth = spec.width;
	ctx.lineCap = 'round';
	ctx.lineJoin = 'round';
	ctx.stroke();
}

function paintFrame(ctx: CanvasRenderingContext2D, w: number, h: number, time: number) {
	ctx.clearRect(0, 0, w, h);
	ctx.globalCompositeOperation = 'lighter';
	for (const spec of RIBBONS) {
		drawRibbonPath(ctx, w, h, spec, time);
	}
	ctx.globalCompositeOperation = 'source-over';
}

function paintStatic(ctx: CanvasRenderingContext2D, w: number, h: number) {
	paintFrame(ctx, w, h, 1.8);
}

export function HeroFluidBackdrop() {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const reduced = useReducedMotion();

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;

		const ctx = canvas.getContext('2d', { alpha: true });
		if (!ctx) return;

		let raf = 0;
		let start = performance.now();

		const resize = () => {
			const parent = canvas.parentElement;
			if (!parent) return;
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			const w = parent.clientWidth;
			const h = parent.clientHeight;
			canvas.width = Math.floor(w * dpr);
			canvas.height = Math.floor(h * dpr);
			canvas.style.width = `${w}px`;
			canvas.style.height = `${h}px`;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			if (reduced) paintStatic(ctx, w, h);
		};

		resize();
		const ro = new ResizeObserver(resize);
		ro.observe(canvas.parentElement!);

		if (reduced) {
			return () => ro.disconnect();
		}

		const frame = (now: number) => {
			const w = canvas.parentElement?.clientWidth ?? 0;
			const h = canvas.parentElement?.clientHeight ?? 0;
			if (w && h) {
				const t = (now - start) * 0.001;
				paintFrame(ctx, w, h, t);
			}
			raf = requestAnimationFrame(frame);
		};

		raf = requestAnimationFrame(frame);
		return () => {
			cancelAnimationFrame(raf);
			ro.disconnect();
		};
	}, [reduced]);

	return (
		<div className="cxp-hero-fluid" aria-hidden>
			<canvas ref={canvasRef} className="cxp-hero-fluid-canvas" />
			<div className="cxp-hero-fluid-vignette" />
			<div className="cxp-hero-fluid-grain" />
		</div>
	);
}