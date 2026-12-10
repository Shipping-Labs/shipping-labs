import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
export function ContactCallout() {
 return <section className="contact-callout"><div><p className="eyebrow">START WITH A CONVERSATION</p><h2>What are you<br/>thinking of building?</h2><p>A few lines about the product are enough to start.</p></div><Link className="button primary" to="/contact">Book a consultation <ArrowUpRight size={18}/></Link></section>;
}
