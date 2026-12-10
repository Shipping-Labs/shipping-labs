import { Link } from 'react-router';

export type Crumb = { label: string; to?: string };

export function Breadcrumb({ items }: { items: Crumb[] }) {
	return (
		<nav className="breadcrumb" aria-label="Breadcrumb">
			<ol>
				{items.map((item, index) => (
					<li key={`${item.label}-${index}`}>
						{item.to ? <Link to={item.to}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
						{index < items.length - 1 ? <span className="breadcrumb-sep">/</span> : null}
					</li>
				))}
			</ol>
		</nav>
	);
}
