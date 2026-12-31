import { useEffect, useState } from 'react';
import { lsMigration } from './config';

const DAY = 86_400_000;
const TRACK_START = Date.UTC(2027, 0, 1);
const SAFE_WEEKS = 8;

function compute(now: number) {
	const cutoff = lsMigration.cutoffUtc;
	const startBy = cutoff - SAFE_WEEKS * 7 * DAY;
	const span = cutoff - TRACK_START;
	const pct = (t: number) => Math.min(100, Math.max(0, ((t - TRACK_START) / span) * 100));
	return {
		daysLeft: Math.max(0, Math.ceil((cutoff - now) / DAY)),
		startByLabel: new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(startBy),
		safePassed: now > startBy,
		todayPct: pct(now),
		windowPct: pct(Math.max(now, startBy)),
	};
}

/** Days left until Lemon Squeezy stops payments, plus the 8-week safe window. Renders on the server, refreshes on mount. */
export function LsCountdown() {
	const [now, setNow] = useState(() => Date.now());
	useEffect(() => setNow(Date.now()), []);
	const c = compute(now);

	return (
		<div className="lsm-countdown" aria-labelledby="lsm-days">
			<div className="lsm-countdown-top">
				<p id="lsm-days" className="lsm-days" suppressHydrationWarning>
					{c.daysLeft}
					<small>days left</small>
				</p>
				<p className="lsm-countdown-note" suppressHydrationWarning>
					{c.safePassed ? (
						<>
							The safe start date has passed. A <strong>2-week rush migration</strong> can still finish before 31 March.
						</>
					) : (
						<>
							Lemon Squeezy says a migration takes <strong>4 to 8 weeks</strong>. To finish safely, start by{' '}
							<strong>{c.startByLabel}</strong>.
						</>
					)}
				</p>
			</div>
			<div className="lsm-track" aria-hidden="true">
				<span className="lsm-track-window" style={{ left: `${c.windowPct}%` }} suppressHydrationWarning />
				<span className="lsm-track-today" style={{ left: `${c.todayPct}%` }} suppressHydrationWarning />
			</div>
			<div className="lsm-track-labels" aria-hidden="true">
				<span>1 Jan</span>
				<span>Feb</span>
				<span>Mar</span>
				<span className="lsm-cutoff">31 Mar · payments stop</span>
			</div>
		</div>
	);
}
