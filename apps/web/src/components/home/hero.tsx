import { Link } from 'react-router';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HeroSystem } from '@/components/home/hero-system';

export function Hero() {
 return <section className="hero hero-new"><div className="hero-content"><div className="eyebrow"><span className="status-dot"/> DIGITAL PRODUCTS & TECHNOLOGY</div><h1>Ideas into software.<br/><span>Built for what’s next.</span></h1><p className="hero-description">Shipping Labs designs and builds digital products for businesses. From web and mobile apps to AI, cloud and custom software, we bring the pieces together.</p><div className="button-row"><Link className="button primary" to="/contact">Book a consultation <ArrowUpRight size={18}/></Link><Link className="button secondary" to="/services">Explore services <ArrowRight size={18}/></Link></div></div><HeroSystem/><div className="trust-strip">{['AI & data', 'Web & mobile', 'Software engineering', 'Cloud & automation'].map((text, i) => <span key={text}><span className="strip-number">0{i + 1}</span>{text}</span>)}</div></section>;
}
