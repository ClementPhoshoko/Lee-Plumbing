import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Phone, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import WhatsAppIcon from '../components/icons/WhatsAppIcon.jsx';
import sectorImage from '../assets/who_we_serve.jpeg';
import heroImage from '../assets/home_hero_section_image.jpeg';
import contactAvatar from '../assets/avatar_worker.png';
import { businessPhone, businessWhatsapp } from '../data/contact.js';
import { clientGroups } from '../data/sectors.js';
import { serviceLinks } from '../data/services.js';
import { customerReviews } from '../data/reviews.js';
import PageMetadata from '../components/seo/PageMetadata.jsx';

function useHomeScrollMotion() {
  useLayoutEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const elements = document.querySelectorAll('.home-page [data-scroll-reveal]');
    if (!elements.length) return undefined;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('is-visible', entry.isIntersecting);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' });

    document.documentElement.classList.add('home-motion-ready');
    elements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove('home-motion-ready');
      elements.forEach((element) => element.classList.remove('is-visible'));
    };
  }, []);
}

function HomeReviews() {
  const [visibleCount, setVisibleCount] = useState(4);
  const [hasPrevious, setHasPrevious] = useState(false);
  const [hasNext, setHasNext] = useState(true);
  const reviewsTrackRef = useRef(null);
  const moreReviewsRef = useRef(null);

  useEffect(() => {
    const track = reviewsTrackRef.current;
    const sentinel = moreReviewsRef.current;
    if (!track || !sentinel || visibleCount >= customerReviews.length || !('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisibleCount((current) => Math.min(current + 3, customerReviews.length));
      }
    }, { root: track, rootMargin: '0px 0px 0px 0px' });

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [visibleCount]);

  useEffect(() => {
    const track = reviewsTrackRef.current;
    if (!track) return undefined;

    function updateControls() {
      const maxScrollLeft = track.scrollWidth - track.clientWidth;
      setHasPrevious(track.scrollLeft > 2);
      setHasNext(visibleCount < customerReviews.length || track.scrollLeft < maxScrollLeft - 2);
    }

    updateControls();
    track.addEventListener('scroll', updateControls, { passive: true });
    window.addEventListener('resize', updateControls);
    const resizeObserver = 'ResizeObserver' in window ? new ResizeObserver(updateControls) : null;
    resizeObserver?.observe(track);

    return () => {
      track.removeEventListener('scroll', updateControls);
      window.removeEventListener('resize', updateControls);
      resizeObserver?.disconnect();
    };
  }, [visibleCount]);

  function scrollReviews(direction) {
    const track = reviewsTrackRef.current;
    if (!track) return;

    if (direction > 0 && !('IntersectionObserver' in window) && visibleCount < customerReviews.length) {
      setVisibleCount((current) => Math.min(current + 3, customerReviews.length));
    }

    track.scrollBy({
      left: direction * track.clientWidth * 0.85,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  }

  return (
    <section className="home-reviews home-brush-section section" aria-labelledby="home-reviews-title">
      <div className="container">
        <div className="home-section-heading home-reviews__heading" data-scroll-reveal>
          <div>
            <p className="home-eyebrow home-eyebrow--light">Customer feedback</p>
            <h2 id="home-reviews-title">Good service starts with listening.</h2>
          </div>
          <div className="home-reviews__controls home-reviews__controls--desktop" role="group" aria-label="Review navigation">
            <button type="button" onClick={() => scrollReviews(-1)} disabled={!hasPrevious} aria-label="Previous reviews" aria-controls="home-reviews-list">
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => scrollReviews(1)} disabled={!hasNext} aria-label="Next reviews" aria-controls="home-reviews-list">
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
        <p className="home-reviews__sample-note">Sample reviews shown for layout preview.</p>
        <div className="home-reviews__grid" id="home-reviews-list" ref={reviewsTrackRef} role="region" aria-label="Customer reviews" tabIndex={0} data-scroll-reveal>
          {customerReviews.slice(0, visibleCount).map(({ quote, name, rating }) => (
            <figure className="home-review" key={name}>
              <div className="home-review__rating" role="img" aria-label={`${rating} out of 5 stars`}>
                {Array.from({ length: 5 }, (_, index) => (
                  <Star key={index} size={16} fill={index < rating ? 'currentColor' : 'none'} aria-hidden="true" />
                ))}
              </div>
              <blockquote>&ldquo;{quote}&rdquo;</blockquote>
              <figcaption>{name}</figcaption>
            </figure>
          ))}
          {visibleCount < customerReviews.length && <span className="home-reviews__sentinel" ref={moreReviewsRef} aria-hidden="true" />}
        </div>
        <div className="home-reviews__controls home-reviews__controls--mobile" role="group" aria-label="Review navigation">
          <button type="button" onClick={() => scrollReviews(-1)} disabled={!hasPrevious} aria-label="Previous reviews" aria-controls="home-reviews-list">
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => scrollReviews(1)} disabled={!hasNext} aria-label="Next reviews" aria-controls="home-reviews-list">
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
      <BrushDivider fill="var(--color-background-muted)" />
    </section>
  );
}

function BrushDivider({ fill = 'var(--color-background-subtle)' }) {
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
        fill={fill}
      />
      <path
        d="m0 74 18-4 17 8 21-8 20 7 19-8 17 7 20-6 16 9 21-7 19 7 20-8 20 7 19-6 22 8 20-7 19 7 22-8 19 7 20-6 22 9 19-8 22 7 19-8 19 7 22-7 19 8 22-9 19 8 21-7 20 9 19-8 22 7 19-9 21 9 20-7 21 8 20-8 21 7 21-9 19 8 22-6 20 9 19-8 21 7 22-9 19 9 21-7 21 7 19-9 23 8 19-7 20 9 22-8 19 7 21-9 19 9 22-7 20 8 20-9 20 8 23-7 19 9 21-8 20 8 21-9 21 8 19-6 22 8 20-9 21 8 19-7 22 8 21-9 19 8 22-7 18 7v34H0Z"
        fill={fill}
        opacity=".9"
      />
    </svg>
  );
}

export default function HomePage() {
  useHomeScrollMotion();

  return (
    <div className="home-page">
      <PageMetadata
        title="Lee Plumbing | Plumbing, Water Metering & Maintenance"
        description="Lee Plumbing provides plumbing maintenance and repairs, water-meter maintenance, pipe and fittings supply, facility maintenance, construction support and general procurement."
        path="/"
      />
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero__content container">
          <div className="home-hero__copy" data-scroll-reveal="left">
            <p className="home-eyebrow">Lee Plumbing · Gauteng, South Africa</p>
            <h1 id="home-title">Plumbing, metering and supply support.</h1>
            <p className="home-hero__summary">
              Maintenance, repairs and materials supply for homes, facilities and project teams.
            </p>
            <div className="home-hero__actions">
              <Link className="button button--light" to="/contact">
                Request a quote <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link className="home-hero__secondary-link" to="/services">
                Explore services <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <figure className="home-hero__image" data-scroll-reveal="right">
            <img src={heroImage} alt="Plumbing maintenance, water-meter work and pipe repairs" />
            <figcaption>
              Plumbing <span>•</span> Water metering maintenance <span>•</span>
              Pipe &amp; fittings supply <span>•</span> General procurement
            </figcaption>
          </figure>
        </div>
        <BrushDivider />
      </section>

      <section className="home-services home-brush-section section" aria-labelledby="home-services-title">
        <div className="container">
          <div className="home-section-heading" data-scroll-reveal>
            <div>
              <p className="home-eyebrow home-eyebrow--light">Our services</p>
              <h2 id="home-services-title">Practical support across plumbing and supply.</h2>
            </div>
            <Link className="text-link" to="/services">
              View all services <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="service-grid">
            {serviceLinks.map(({ label, description, href, image, imageAlt, imagePosition }) => (
              <article className="service-card" key={href} data-scroll-reveal>
                <Link className="service-card__link" to={href}>
                  <div className="service-card__image-wrap">
                    <img
                      src={image}
                      alt={imageAlt}
                      loading="lazy"
                      style={imagePosition ? { objectPosition: imagePosition } : undefined}
                    />
                  </div>
                  <div className="service-card__content">
                    <h3>{label}</h3>
                    <p>{description}</p>
                    <span className="service-card__more">
                      Learn more <ArrowRight size={16} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
          <div className="home-services__album-link" data-scroll-reveal>
            <Link className="text-link" to="/album">
              See our work <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <BrushDivider fill="var(--color-background)" />
      </section>

      <section className="home-sectors home-brush-section section" aria-labelledby="home-sectors-title">
        <div className="home-sectors__inner container">
          <figure className="home-sectors__image-wrap" data-scroll-reveal="left">
            <img
              src={sectorImage}
              alt="Plumbing technician working on pipe fittings while wearing protective equipment"
              loading="lazy"
            />
          </figure>
          <div className="home-sectors__intro" data-scroll-reveal="right">
            <p className="home-eyebrow home-eyebrow--light">
              <ArrowRight size={14} aria-hidden="true" /> Who we serve
            </p>
            <h2 id="home-sectors-title">Plumbing support for homes, facilities and project teams.</h2>
            <p>
              Lee Plumbing works with public- and private-sector clients. Public
              sector engagements are subject to the relevant procurement process.
            </p>
            <ul className="client-list">
              {clientGroups.map((group) => (
                <li key={group} data-scroll-reveal>
                  <span className="client-list__check"><Check size={14} strokeWidth={2.5} aria-hidden="true" /></span>
                  <span>{group}</span>
                </li>
              ))}
            </ul>
            <Link className="button button--primary" to="/sectors">
              See who we serve <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <BrushDivider fill="var(--color-background-subtle)" />
      </section>

      <section className="home-approach home-brush-section section" aria-labelledby="home-approach-title">
        <div className="home-approach__inner container" data-scroll-reveal>
          <div>
            <p className="home-eyebrow home-eyebrow--light">Our approach</p>
            <h2 id="home-approach-title">Clear communication. Careful attention to scope.</h2>
          </div>
          <p>
            We focus on clear communication and quotations, safe work to agreed
            specifications, appropriately qualified personnel, dependable
            sourcing and transparent invoicing.
          </p>
        </div>
        <BrushDivider fill="var(--color-background-muted)" />
      </section>

      <section className="home-registration home-brush-section section" aria-labelledby="home-registration-title">
        <div className="container" data-scroll-reveal>
          <div className="home-registration__heading">
            <div>
              <p className="home-eyebrow home-eyebrow--light">Company details</p>
              <h2 id="home-registration-title">Company and supplier details.</h2>
            </div>
            <Link className="text-link" to="/compliance">
              Compliance &amp; registration <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <p className="home-registration__summary">
            Company registration and procurement information for client enquiries.
          </p>
        </div>
        <BrushDivider fill="var(--color-background)" />
      </section>

      <HomeReviews />

      <section className="home-contact home-brush-section section" aria-labelledby="home-contact-title">
        <div className="home-contact__inner container" data-scroll-reveal>
          <figure className="home-contact__avatar">
            <img src={contactAvatar} alt="Illustration of a plumbing professional in protective work gear" loading="lazy" />
          </figure>
          <div className="home-contact__copy">
            <p className="home-eyebrow home-eyebrow--light">Start a conversation</p>
            <h2 id="home-contact-title">Have a plumbing, metering or maintenance requirement?</h2>
            <p>Contact Lee Plumbing to discuss your requirements and request a quotation.</p>
          </div>
          <div className="home-contact__actions">
            <Link className="button button--primary" to="/contact">
              Request a quote <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <a className="home-contact__phone" href={businessPhone.href}>
              <Phone size={17} aria-hidden="true" /> {businessPhone.display}
            </a>
            <a className="home-contact__whatsapp" href={businessWhatsapp.href} target="_blank" rel="noreferrer">
              <WhatsAppIcon size={17} /> {businessWhatsapp.display}
            </a>
          </div>
        </div>
        <BrushDivider fill="var(--neutral-900)" />
      </section>
    </div>
  );
}
