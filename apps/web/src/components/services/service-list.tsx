import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { services } from '@/data/site';
export function ServiceList({ preview = false }: { preview?: boolean }) {
 return <section className="section service-section"><span className="edge-label">01 / WHAT WE DO</span><div className="section-heading"><div><p className="eyebrow">OUR SERVICES</p><h2>One partner for<br/>the whole job.</h2></div><p>We handle planning, design, and building<br/>so you are not juggling five vendors.</p></div><div className="service-list">{services.slice(0, preview ? 5 : services.length).map(service => <article key={service.number} className="service-row"><span className="row-number">{service.number}</span><div><h3>{service.title}</h3><span className="micro-label">{service.tag}</span></div><p>{service.description}</p></article>)}</div>{preview && <Link className="text-link" to="/services">See all services <ArrowUpRight size={18}/></Link>}</section>;
}
