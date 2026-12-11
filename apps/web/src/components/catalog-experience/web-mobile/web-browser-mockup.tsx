import type { ReactNode } from 'react';

export function WebBrowserMockup({
	children,
	url = 'yoursite.com',
	large = true,
}: {
	children: ReactNode;
	url?: string;
	large?: boolean;
}) {
	return (
		<div className={`cxp-wm-artifact-browser${large ? ' cxp-wm-artifact-browser--lg' : ''}`}>
			<div className="cxp-wm-artifact-browser-bar" aria-hidden>
				<span />
				<span />
				<span />
				<em>{url}</em>
			</div>
			<div className="cxp-wm-artifact-browser-body">{children}</div>
		</div>
	);
}