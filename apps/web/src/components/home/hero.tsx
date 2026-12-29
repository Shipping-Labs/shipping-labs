import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { HeroSystem } from "@/components/home/hero-system";
import { BookCallButton } from "@/components/calendly/book-call-button";
import { ProposalFormLink } from "@/components/contact/proposal-form-link";
import { studioBooking } from "@/data/site";

export function Hero() {
  return (
    <section className="hero hero-new">
      <div className="hero-content">
        <div className="eyebrow">
          <span className="status-dot" /> AI & SOFTWARE FOR YOUR BUSINESS
        </div>
        <h1>
          Software products
          <br />
          <span>and custom AI.</span>
        </h1>
        <p className="hero-description">
          We design and build software products, AI automations and workflows, and custom AI products—so you can launch faster, cut manual work, and modernise systems that slow you down.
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
        {[
          "AI & data",
          "Web & mobile",
          "Custom software",
          "Cloud & automation",
        ].map((text, i) => (
          <span key={text}>
            <span className="strip-number">0{i + 1}</span>
            {text}
          </span>
        ))}
      </div>
    </section>
  );
}
