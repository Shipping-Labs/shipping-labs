import type { ReactNode } from 'react';
import { Check, Loader2, Radio, ShieldAlert, UserRound } from 'lucide-react';

export type SupportLiveVariant = 'listen' | 'run' | 'ok' | 'warn' | 'pending';

const icons: Record<SupportLiveVariant, ReactNode> = {
	listen: <Radio size={13} strokeWidth={1.5} />,
	run: <Loader2 size={13} strokeWidth={1.5} className="cxp-spin" />,
	ok: <Check size={13} strokeWidth={2.5} />,
	warn: <UserRound size={13} strokeWidth={1.5} />,
	pending: <ShieldAlert size={13} strokeWidth={1.5} />,
};

export function SupportLiveStatus({ variant, label }: { variant: SupportLiveVariant; label: string }) {
	return (
		<span className={`cxp-support-live cxp-support-live--${variant}`}>
			<span className="cxp-support-live-dot" aria-hidden />
			<span className="cxp-support-live-icon" aria-hidden>
				{icons[variant]}
			</span>
			<span className="cxp-support-live-text">{label}</span>
		</span>
	);
}