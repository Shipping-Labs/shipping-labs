export function PageIntro({ label, title, description }: { label: string; title: string; description: string }) {
 return <section className="page-intro"><span className="edge-label">SHIPPING LABS / {label}</span><p className="eyebrow"><span className="status-dot"/>{label}</p><h1>{title}</h1><p className="intro-description">{description}</p></section>;
}
