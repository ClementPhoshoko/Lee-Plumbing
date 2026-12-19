import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { businessPhone } from '../data/contact.js';
import { serviceLinks } from '../data/navigation.js';

const clientGroups = [
  'Government and public entities',
  'Municipalities and public facilities',
  'Construction and building contractors',
  'Property and facilities managers',
  'Schools and commercial premises',
  'Residential clients',
];

function BrushDivider() {
  return (
    <svg
      className="brush-divider"
      viewBox="0 0 1440 108"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M0 62 22 58 38 65 61 54 80 60 103 47 119 57 141 50 161 62 183 53 202 59 226 45 244 55 264 52 281 64 304 52 325 59 347 46 366 58 386 50 408 62 429 54 450 65 472 49 490 57 511 45 531 58 553 52 572 63 594 48 613 57 635 42 653 55 675 50 697 65 717 53 738 59 759 46 778 58 799 50 821 63 841 52 862 59 884 43 902 55 925 49 945 64 964 52 986 60 1008 45 1027 56 1047 49 1068 64 1088 54 1108 60 1130 46 1149 58 1171 50 1190 64 1210 52 1232 59 1254 43 1273 56 1294 49 1315 64 1336 53 1358 60 1380 46 1400 57 1420 51 1440 60V108H0Z"
        fill="var(--color-background-subtle)"
      />
      <path
        d="m0 74 18-4 17 8 21-8 20 7 19-8 17 7 20-6 16 9 21-7 19 7 20-8 20 7 19-6 22 8 20-7 19 7 22-8 19 7 20-6 22 9 19-8 22 7 19-8 19 7 22-7 19 8 22-9 19 8 21-7 20 9 19-8 22 7 19-9 21 9 20-7 21 8 20-8 21 7 21-9 19 8 22-6 20 9 19-8 21 7 22-9 19 9 21-7 21 7 19-9 23 8 19-7 20 9 22-8 19 7 21-9 19 9 22-7 20 8 20-9 20 8 23-7 19 9 21-8 20 8 21-9 21 8 19-6 22 8 20-9 21 8 19-7 22 8 21-9 19 8 22-7 18 7v34H0Z"
        fill="var(--color-background-subtle)"
        opacity=".9"
      />
    </svg>
  );
}

export default function HomePage() {
  return (
    <div className="home-page">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero__content container">
          <p className="home-eyebrow">Lee Plumbing · Gauteng, South Africa</p>
          <h1 id="home-title">Reliable plumbing. Dependable water &amp; maintenance solutions.</h1>
          <p className="home-hero__summary">
            Plumbing maintenance and repairs, water-meter maintenance, materials
            supply, facility support, construction support and general procurement.
          </p>
          <div className="home-hero__actions">
            <a className="button button--light" href="/contact">
              Request a quote <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a className="home-hero__secondary-link" href="/services">
              Explore our services <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
          <p className="home-hero__qualification">
            Work is undertaken subject to capacity, qualifications, registrations
            and project requirements.
          </p>
        </div>
        <BrushDivider />
      </section>

      <section className="home-services section" aria-labelledby="home-services-title">
        <div className="container">
          <div className="home-section-heading">
            <div>
              <p className="home-eyebrow home-eyebrow--light">Our services</p>
              <h2 id="home-services-title">Practical support across plumbing and supply.</h2>
            </div>
            <a className="text-link" href="/services">
              View all services <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="service-list">
            {serviceLinks.map(({ label, description, href, Icon }, index) => (
              <a className="service-list__item" href={href} key={href}>
                <span className="service-list__number">0{index + 1}</span>
                <span className="service-list__icon"><Icon size={20} strokeWidth={1.8} aria-hidden="true" /></span>
                <span className="service-list__copy">
                  <span className="service-list__title">{label}</span>
                  <span className="service-list__description">{description}</span>
                </span>
                <ArrowRight className="service-list__arrow" size={18} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="home-sectors section" aria-labelledby="home-sectors-title">
        <div className="home-sectors__inner container">
          <div className="home-sectors__intro">
            <p className="home-eyebrow home-eyebrow--light">Who we serve</p>
            <h2 id="home-sectors-title">Support for different places and project needs.</h2>
            <p>
              Lee Plumbing works with public- and private-sector clients. Public
              sector engagements are subject to the relevant procurement process.
            </p>
            <a className="text-link" href="/sectors">
              See who we serve <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
          <ul className="client-list">
            {clientGroups.map((group) => <li key={group}>{group}</li>)}
          </ul>
        </div>
      </section>

      <section className="home-approach section" aria-labelledby="home-approach-title">
        <div className="home-approach__inner container">
          <div>
            <p className="home-eyebrow home-eyebrow--light">Our approach</p>
            <h2 id="home-approach-title">Clear communication. Careful attention to scope.</h2>
          </div>
          <p>
            The company’s stated approach centres on client-focused communication,
            attention to safety and agreed specifications, suitably qualified
            personnel, dependable sourcing and transparent invoicing.
          </p>
        </div>
      </section>

      <section className="home-contact section" aria-labelledby="home-contact-title">
        <div className="home-contact__inner container">
          <div>
            <p className="home-eyebrow home-eyebrow--light">Start a conversation</p>
            <h2 id="home-contact-title">Have a plumbing, metering or maintenance requirement?</h2>
            <p>Contact Lee Plumbing to discuss your requirements and request a quotation.</p>
          </div>
          <div className="home-contact__actions">
            <a className="button button--primary" href="/contact">
              Request a quote <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a className="home-contact__phone" href={businessPhone.href}>
              <Phone size={17} aria-hidden="true" /> {businessPhone.display}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
