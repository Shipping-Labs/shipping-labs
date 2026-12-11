import type { ReactNode } from 'react';

/** Minimal device chrome — thin bezel, black island, content in safe area below notch. */
export function MobilePhoneMockup({ children }: { children: ReactNode }) {
	return (
		<div className="cxp-wm-phone-mockup">
			<div className="cxp-wm-phone-mockup-screen">
				<div className="cxp-wm-phone-mockup-island" aria-hidden />
				<div className="cxp-wm-phone-mockup-screen-inner">{children}</div>
				<div className="cxp-wm-phone-mockup-home" aria-hidden />
			</div>
		</div>
	);
}