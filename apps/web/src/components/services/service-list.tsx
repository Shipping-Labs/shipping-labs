import { Fragment } from 'react';
import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { services } from '@/data/site';
import {
	homeLandingServiceHeading,
	homeLandingServicePreview,
} from '@/data/home-landing';
export function ServiceList({
	preview = false,
	landing = false,
}: {
	preview?: boolean;
	landing?: boolean;
}) {
	return (
		<section className="section service-section">
			<div className={`section-heading${landing ? ' section-heading--stack' : ''}`}>
				<div>
					<p className="eyebrow">OUR SERVICES</p>
					<h2>
						{landing ? (
							homeLandingServiceHeading
						) : (
							<>
								One partner for
								<br />
								the whole job.
							</>
						)}
					</h2>
				</div>
				{!landing ? (
					<p>
						We handle planning, design, and building
						<br />
						so you are not juggling five vendors.
					</p>
				) : null}
			</div>
			<div className="service-list">
				{landing
					? homeLandingServicePreview.map(service => (
							<article key={service.number} className="service-row">
								<span className="row-number">{service.number}</span>
								<div>
									<h3>{service.title}</h3>
								</div>
								<p>
									{service.description}{' '}
									<span className="service-row-links">
										{service.links.map((link, index) => (
											<Fragment key={link.to}>
												{index > 0 ? ' · ' : null}
												<Link to={link.to}>{link.label}</Link>
											</Fragment>
										))}
									</span>
								</p>
							</article>
						))
					: services
							.slice(0, preview ? 5 : undefined)
							.map(service => (
								<article key={service.number} className="service-row">
									<span className="row-number">{service.number}</span>
									<div>
										<h3>{service.title}</h3>
										<span className="micro-label">{service.tag}</span>
									</div>
									<p>{service.description}</p>
								</article>
							))}
			</div>
			{preview ? (
				<Link className="text-link" to="/services">
					See all services <ArrowUpRight size={18} />
				</Link>
			) : null}
		</section>
	);
}