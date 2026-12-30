import React, { useLayoutEffect } from 'react';
import { ArrowRight, Eye, MessageCircle, PackageCheck, ShieldCheck, Target, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import meterImage from '../assets/who_we_serve.jpeg';
import pipeworkImage from '../assets/services/1000423648.jpg';
import PageMetadata from '../components/seo/PageMetadata.jsx';
import './AboutPage.css';

const companyFacts = [
  { label: 'Established', value: '2018', emphasis: true },
  { label: 'Business', value: 'South African supplier and service provider' },
  { label: 'Trading name', value: 'Lee Plumbing' },
];

const values = [
  {
    title: 'Clear Communication',
    description: 'Understanding client needs and providing clear quotations.',
    Icon: MessageCircle,
  },
  {
    title: 'Quality Workmanship',
    description: 'Attention to safety and agreed specifications.',
    Icon: ShieldCheck,
  },
  {
    title: 'Professional Responsibility',
    description: 'Using suitably qualified personnel for specialised work.',
    Icon: Users,
  },
  {
    title: 'Dependable Supply',
    description: 'Responsible sourcing, delivery and transparent invoicing.',
    Icon: PackageCheck,
  },
];

function AboutBrushDivider({ fill = 'var(--color-background)' }) {
  return (
    <svg className="about-brush-divider" viewBox="0 0 1440 108" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d="M0 62 22 58 38 65 61 54 80 60 103 47 119 57 141 50 161 62 183 53 202 59 226 45 244 55 264 52 281 64 304 52 325 59 347 46 366 58 386 50 408 62 429 54 450 65 472 49 490 57 511 45 531 58 553 52 572 63 594 48 613 57 635 42 653 55 675 50 697 65 717 53 738 59 759 46 778 58 799 50 821 63 841 52 862 59 884 43 902 55 925 49 945 64 964 52 986 60 1008 45 1027 56 1047 49 1068 64 1088 54 1108 60 1130 46 1149 58 1171 50 1190 64 1210 52 1232 59 1254 43 1273 56 1294 49 1315 64 1336 53 1358 60 1380 46 1400 57 1420 51 1440 60V108H0Z" fill={fill} />
      <path d="m0 74 18-4 17 8 21-8 20 7 19-8 17 7 20-6 16 9 21-7 19 7 20-8 20 7 19-6 22 8 20-7 19 7 22-8 19 7 20-6 22 9 19-8 22 7 19-8 19 7 22-7 19 8 22-9 19 8 21-7 20 9 19-8 22 7 19-9 21 9 20-7 21 8 20-8 21 7 21-9 19 8 22-6 20 9 19-8 21 7 22-9 19 9 21-7 21 7 19-9 23 8 19-7 20 9 22-8 19 7 21-9 19 9 22-7 20 8 20-9 20 8 23-7 19 9 21-8 20 8 21-9 21 8 19-6 22 8 20-9 21 8 19-7 22 8 21-9 19 8 22-7 18 7v34H0Z" fill={fill} opacity=".9" />
    </svg>
  );
}

function useAboutScrollReveal() {
  useLayoutEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const elements = document.querySelectorAll('.about-page [data-scroll-reveal]');
    if (!elements.length) return undefined;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' });

    document.documentElement.classList.add('about-motion-ready');
    elements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove('about-motion-ready');
      elements.forEach((element) => element.classList.remove('is-visible'));
    };
  }, []);
}

export default function AboutPage() {
  useAboutScrollReveal();

  return (
    <div className="about-page">
      <PageMetadata
        title="About Lee Plumbing | Netshivhazwaulu EO Holdings"
        description="Learn about Lee Plumbing, the trading name of Netshivhazwaulu EO Holdings (Pty) Ltd, its background, mission, vision and service principles."
        path="/about"
      />
      <section className="about-intro section" aria-labelledby="about-who-title">
        <div className="about-intro__inner container">
          <figure className="about-intro__image" data-scroll-reveal="left">
            <img src={meterImage} alt="A technician inspecting pipework and a water meter" fetchPriority="high" />
          </figure>
          <div className="about-intro__copy" data-scroll-reveal="right">
            <p className="about-eyebrow about-eyebrow--dark">Company overview</p>
            <h1 id="about-who-title">Who We Are</h1>
            <p>
              Lee Plumbing is the trading name of Netshivhazwaulu EO Holdings (Pty) Ltd, a South African company registered in 2018. We provide plumbing maintenance, water metering maintenance, pipe and fittings supply, building and facility maintenance, construction support and general procurement services.
            </p>
            <dl className="about-facts">
              {companyFacts.map(({ label, value, emphasis }) => (
                <div className={`about-facts__item${emphasis ? ' about-facts__item--emphasis' : ''}`} key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="about-purpose about-brush-section section" aria-label="Our mission and vision">
        <div className="about-purpose__grid container">
          <article className="purpose-card" data-scroll-reveal="left">
            <Target className="purpose-card__icon" size={38} strokeWidth={1.7} aria-hidden="true" />
            <div>
              <h2>Our Mission</h2>
              <p>To provide dependable supply and maintenance solutions that respond to client requirements, uphold professional standards and build long-term working relationships.</p>
            </div>
          </article>
          <article className="purpose-card" data-scroll-reveal="right">
            <Eye className="purpose-card__icon" size={38} strokeWidth={1.7} aria-hidden="true" />
            <div>
              <h2>Our Vision</h2>
              <p>To grow into a trusted supplier and maintenance service provider serving public and private-sector clients across South Africa.</p>
            </div>
          </article>
        </div>
        <AboutBrushDivider />
      </section>

      <section className="about-values about-brush-section section" aria-labelledby="about-values-title">
        <div className="container">
          <div className="about-values__heading" data-scroll-reveal>
            <span className="about-values__accent" aria-hidden="true" />
            <p className="about-eyebrow about-eyebrow--dark">How we work</p>
            <h2 id="about-values-title">Our Approach &amp; Values</h2>
            <p>We are guided by strong principles that help us deliver quality service, every time.</p>
          </div>
          <div className="about-values__grid">
            {values.map(({ title, description, Icon }) => (
              <article className="value-card" key={title} data-scroll-reveal>
                <Icon className="value-card__icon" size={30} strokeWidth={1.8} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
        <AboutBrushDivider fill="var(--color-background-subtle)" />
      </section>

      <section className="about-cta about-brush-section section" aria-labelledby="about-cta-title">
        <div className="about-cta__inner container">
          <img className="about-cta__image" data-scroll-reveal="left" src={pipeworkImage} alt="Plumbing pipework installation" loading="lazy" />
          <div className="about-cta__copy" data-scroll-reveal="right">
            <h2 id="about-cta-title">Let’s work together.</h2>
            <p>Have a plumbing, water metering or maintenance requirement? Speak to Lee Plumbing about your needs.</p>
          </div>
          <Link className="button button--light about-cta__button" data-scroll-reveal to="/contact">
            Contact Us <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <AboutBrushDivider fill="var(--neutral-900)" />
      </section>
    </div>
  );
}
