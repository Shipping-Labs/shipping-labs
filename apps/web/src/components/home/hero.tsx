import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { HeroSystem } from '@/components/home/hero-system';
import { BookCallButton } from '@/components/calendly/book-call-button';
import { ProposalFormLink } from '@/components/contact/proposal-form-link';
import { studioBooking } from '@/data/site';

export function Hero() {
 return (
  <section className="hero hero-new">
   <div className="hero-content">
    <div className="eyebrow">
     <span className="status-dot" /> AI & SOFTWARE FOR YOUR BUSINESS
    </div>
    <h1>
     AI and software
     <br />
     <span>built on your data.</span>
    </h1>
    <p className="hero-description">
     We design and build AI features and products on your data, with clear milestones, agreed targets, and full ownership of the source code.
    </p>
    <div className="hero-cta-block">
     <div className="button-row">
      <BookCallButton className="button primary">
       {studioBooking.bookCtaLabel} <ArrowUpRight size={18} />
      </BookCallButton>
      <ProposalFormLink className="button secondary" />
     </div>
     <Link className="text-link hero-services-link" to="/services">
      See all services
     </Link>
    </div>
   </div>
   <HeroSystem />
   <div className="trust-strip">
    {['AI & data', 'Web & mobile', 'Custom software', 'Cloud & automation'].map((text, i) => (
     <span key={text}>
      <span className="strip-number">0{i + 1}</span>
      {text}
     </span>
    ))}
   </div>
  </section>
 );
}